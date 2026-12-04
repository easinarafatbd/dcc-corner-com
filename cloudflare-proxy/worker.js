// Serves dcccorner.com from the Netlify deploy (dcc-corner.netlify.app).
// Netlify cannot take the custom domain (an old Netlify DNS zone on another
// team still claims it), so Cloudflare forwards requests instead. This worker
// only passes requests through, so it stays far below the free-plan CPU limit.
const ORIGIN = "dcc-corner.netlify.app";
const PUBLIC_HOST = "dcccorner.com";

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.hostname === "www." + PUBLIC_HOST) {
      url.hostname = PUBLIC_HOST;
      return Response.redirect(url.toString(), 301);
    }

    const upstream = new URL(url.pathname + url.search, "https://" + ORIGIN);
    const headers = new Headers(request.headers);
    headers.set("X-Forwarded-Host", PUBLIC_HOST);
    // Next.js checks Origin against the host it sees; present the Netlify origin.
    if (headers.has("Origin")) headers.set("Origin", "https://" + ORIGIN);

    const response = await fetch(upstream, {
      method: request.method,
      headers,
      body: request.body,
      redirect: "manual",
    });

    const out = new Response(response.body, response);
    const location = out.headers.get("Location");
    if (location && location.includes(ORIGIN)) {
      out.headers.set("Location", location.replaceAll(ORIGIN, PUBLIC_HOST));
    }
    return out;
  },
};
