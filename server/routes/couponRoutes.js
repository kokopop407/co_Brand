// server/routes/couponRoutes.js
// Endpoints for coupon validation and application

const express = require('express');
const router = express.Router();
const { validateCoupon } = require('../controllers/couponController');

router.post('/validate', validateCoupon);

module.exports = router;
