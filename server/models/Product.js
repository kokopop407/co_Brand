// server/models/Product.js
// Product schema for coffee items

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    imageUrl: { type: String },
    category: { type: String },
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    // stock quantity for inventory management
    countInStock: { type: Number, default: 0 },
    // flag for featured products
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
