const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

const getPopularProducts = asyncHandler(async (req, res) => {
  const popularProducts = await Product.find({})
    .sort({ rating: -1, numReviews: -1 })
    .limit(10)
    .lean();

  res.json(popularProducts);
});

const getRelatedProducts = asyncHandler(async (req, res) => {
  const { category } = req.params;

  if (!category) {
    res.status(400);
    throw new Error('Category is required');
  }

  const relatedProducts = await Product.find({ category })
    .sort({ createdAt: -1 })
    .limit(8)
    .lean();

  res.json(relatedProducts);
});

module.exports = { getPopularProducts, getRelatedProducts };
