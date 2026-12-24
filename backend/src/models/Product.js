import mongoose from 'mongoose';

const weightOptionSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, trim: true, index: true },
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true, index: true },
    subCategory: { type: String, default: '', trim: true },
    price: { type: Number, required: true, min: 0 },
    weight: { type: String, required: true, trim: true },
    weights: { type: [weightOptionSchema], default: [] },
    description: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    featured: { type: Boolean, default: false, index: true },
    egglessAvailable: { type: Boolean, default: true },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Product = mongoose.model('Product', productSchema);
