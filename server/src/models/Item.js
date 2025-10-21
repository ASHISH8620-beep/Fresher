import mongoose from 'mongoose';

const ItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 1, maxlength: 200 },
    description: { type: String, trim: true, maxlength: 2000, default: '' },
    priceCents: { type: Number, required: true, min: 0 },
    sku: { type: String, required: true, unique: true, index: true },
  },
  { timestamps: true, versionKey: 'version' }
);

ItemSchema.index({ name: 1 });

export const Item = mongoose.model('Item', ItemSchema);
