// server/routes/recommendationRoutes.js
// Endpoints for product recommendations based on category, popularity, etc.

const express = require('express');
const router = express.Router();
const {
  getPopularProducts,
  getRelatedProducts,
} = require('../controllers/recommendationController');

router.get('/popular', getPopularProducts);
router.get('/:category', getRelatedProducts);

module.exports = router;
