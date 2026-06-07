// server/controllers/reviewController.js
// CRUD for product reviews – only authenticated users can create

const asyncHandler = require('express-async-handler');
const Review = require('../models/Review');
const Product = require('../models/Product');

// @desc    Create a new review for a product
// @route   POST /api/reviews/:productId
// @access  Private
const addReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const productId = req.params.productId;

  // Verify product exists
  const product = await Product.findById(productId);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  // Check if the user already reviewed this product
  const alreadyReviewed = await Review.findOne({
    product: productId,
    user: req.user._id,
  });
  if (alreadyReviewed) {
    res.status(400);
    throw new Error('Product already reviewed by this user');
  }

  const review = await Review.create({
    user: req.user._id,
    product: productId,
    rating,
    comment,
  });

  // Recalculate product rating & count
  const reviews = await Review.find({ product: productId });
  const numReviews = reviews.length;
  const avgRating =
    reviews.reduce((acc, cur) => acc + cur.rating, 0) / numReviews;

  product.rating = avgRating;
  product.numReviews = numReviews;
  await product.save();

  res.status(201).json(review);
});

// @desc    Get all reviews for a product
// @route   GET /api/reviews/:productId
// @access  Public
const getProductReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId })
    .populate('user', 'name')
    .sort({ createdAt: -1 });
  res.json(reviews);
});

module.exports = { addReview, getProductReviews };
