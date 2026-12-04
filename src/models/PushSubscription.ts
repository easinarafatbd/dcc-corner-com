import mongoose from 'mongoose';
import { defineModel } from '@/lib/db';

const pushSubscriptionSchema = new mongoose.Schema(
  {
    endpoint: {
      type: String,
      required: true,
      unique: true,
    },
    keys: {
      p256dh: {
        type: String,
        required: true,
      },
      auth: {
        type: String,
        required: true,
      },
    },
  },
  {
    timestamps: true,
  }
);

const PushSubscription = defineModel('PushSubscription', pushSubscriptionSchema);

export default PushSubscription;
