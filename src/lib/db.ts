import mongoose, { type Connection, type Model, type Schema } from 'mongoose';
import { after } from 'next/server';

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.warn('Please define the MONGODB_URI environment variable inside .env.local');
}

function getUri() {
  const uri = process.env.MONGODB_URI || MONGODB_URI;
  if (!uri) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
  }
  return uri;
}

/**
 * Cloudflare Workers (workerd) does not let one request use a socket opened by
 * another request: a shared, cached connection hangs or fails under concurrent
 * traffic. So on Workers every request gets its own connection, which is closed
 * once the response has been sent. On Node.js (next dev / next start) we keep the
 * usual single cached connection.
 */
const isWorkers =
  typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers';

// Set per request by the OpenNext worker entry (backed by AsyncLocalStorage).
const CLOUDFLARE_CONTEXT = Symbol.for('__cloudflare-context__');

const schemas = new Map<string, Schema>();
const requestConnections = new WeakMap<object, Connection>();

function currentRequestScope(): object | undefined {
  if (!isWorkers) return undefined;
  return (globalThis as any)[CLOUDFLARE_CONTEXT]?.ctx;
}

function requestConnection(scope: object): Connection {
  let conn = requestConnections.get(scope);
  if (conn) return conn;

  conn = mongoose.createConnection(getUri(), {
    maxPoolSize: 5,
    minPoolSize: 0,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 30000,
  });
  for (const [name, schema] of schemas) conn.model(name, schema);
  requestConnections.set(scope, conn);

  const opened = conn;
  const close = () => opened.close().catch(() => {});
  try {
    // Runs after the response (including streamed RSC) has finished.
    after(close);
  } catch {
    // Outside a Next.js request scope: let the runtime clean up when the request ends.
  }
  return conn;
}

/**
 * Registers a Mongoose model. On Node.js it returns the normal global model.
 * On Workers it returns a proxy that forwards every call to the same model bound
 * to the current request's connection, so callers keep writing `Product.find()`.
 */
export function defineModel(name: string, schema: Schema): Model<any> {
  schemas.set(name, schema);
  const base: Model<any> = mongoose.models[name] || mongoose.model(name, schema);
  if (!isWorkers) return base;

  const current = (): Model<any> => {
    const scope = currentRequestScope();
    if (!scope) return base;
    const conn = requestConnection(scope);
    return conn.models[name] || conn.model(name, schema);
  };

  return new Proxy(base, {
    get(_target, prop) {
      const model = current();
      const value = Reflect.get(model, prop, model);
      return typeof value === 'function' && prop !== 'prototype' ? value.bind(model) : value;
    },
    construct(_target, args) {
      return Reflect.construct(current(), args);
    },
  });
}

let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function connectToDatabase() {
  const scope = currentRequestScope();
  if (scope) {
    await requestConnection(scope).asPromise();
    return mongoose;
  }

  if (cached.conn) {
    return cached.conn;
  }

  const uri = getUri();

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 10,
      minPoolSize: 2,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    cached.promise = mongoose.connect(uri, opts).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default connectToDatabase;
