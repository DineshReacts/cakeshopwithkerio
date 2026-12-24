import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    productId: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    weight: { type: String, required: true, trim: true },
    quantity: { type: Number, required: true, min: 1, max: 50 },
    unitPrice: { type: Number, required: true, min: 0 },
    lineTotal: { type: Number, required: true, min: 0 },
    image: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderId: { type: String, required: true, unique: true, index: true },
    status: {
      type: String,
      enum: ['confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'],
      default: 'confirmed',
    },
    items: { type: [orderItemSchema], required: true },
    pricing: {
      subtotal: { type: Number, required: true, min: 0 },
      deliveryFee: { type: Number, required: true, min: 0 },
      total: { type: Number, required: true, min: 0 },
      currency: { type: String, default: 'INR' },
    },
    customer: {
      name: { type: String, required: true, trim: true, maxlength: 100 },
      mobile: { type: String, required: true, trim: true },
      email: { type: String, required: true, trim: true, maxlength: 254 },
      address: { type: String, required: true, trim: true, maxlength: 500 },
      deliveryDate: { type: String, required: true },
      deliveryTime: { type: String, required: true },
      instructions: { type: String, default: '', trim: true, maxlength: 500 },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Order = mongoose.model('Order', orderSchema);
