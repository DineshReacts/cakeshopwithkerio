import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, trim: true, maxlength: 254 },
    phone: { type: String, default: '', trim: true, maxlength: 20 },
    message: { type: String, required: true, trim: true, maxlength: 2000 },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Contact = mongoose.model('Contact', contactSchema);
