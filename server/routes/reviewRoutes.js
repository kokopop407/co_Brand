// server/routes/reviewRoutes.js
// Review routes – protected for creating, public for reading

const express = require('express');
const { addReview, getProductReviews } = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Get reviews for a product (public)
router.get('/:productId', getProductReviews);

// Add a review – user must be logged in
router.post('/:productId', protect, addReview);

module.exports = router;
