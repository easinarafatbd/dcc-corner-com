import mongoose from 'mongoose';
import { defineModel } from '@/lib/db';

const popupOfferSchema = new mongoose.Schema(
  {
    imageUrl: {
      type: String,
      required: true,
    },
    linkUrl: {
      type: String,
      default: '/shop',
    },
    isActive: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const PopupOffer = defineModel('PopupOffer', popupOfferSchema);

export default PopupOffer;
