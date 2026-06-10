// server/models/Product.js
// Product schema for coffee items

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    description: { type: String, trim: true, required: true },
    price: { type: Number, required: true, min: 0 },
    imageUrl: { type: String, trim: true, required: true },
    category: { type: String, trim: true, index: true, required: true },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0, min: 0 },
    countInStock: { type: Number, default: 0, min: 0 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

productSchema.index({ featured: 1, category: 1, createdAt: -1 });

module.exports = mongoose.model('Product', productSchema);
