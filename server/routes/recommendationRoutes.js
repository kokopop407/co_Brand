// server/routes/recommendationRoutes.js
// Endpoints for product recommendations based on category, popularity, etc.

const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// @route   GET /api/recommendations/popular
// @desc    Get popular products (by sales or rating)
router.get('/popular', async (req, res) => {
  try {
    const popularProducts = await Product.find({})
      .sort({ rating: -1, numReviews: -1 })
      .limit(10);
    res.json(popularProducts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// @route   GET /api/recommendations/:category
// @desc    Get related products in same category
router.get('/:category', async (req, res) => {
  try {
    const category = req.params.category;
    const relatedProducts = await Product.find({ category })
      .sort({ createdAt: -1 })
      .limit(8);
    res.json(relatedProducts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;