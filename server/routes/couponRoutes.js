// server/routes/couponRoutes.js
// Endpoints for coupon validation and application

const express = require('express');
const router = express.Router();
const Coupon = require('../models/couponModel');

// @route   POST /api/coupons/validate
// @desc    Validate a coupon code
router.post('/validate', async (req, res) => {
  const { code, totalAmount } = req.body;

  try {
    const coupon = await Coupon.findOne({ code: code.toUpperCase() });
    if (!coupon) {
      return res.status(404).json({ message: 'Coupon not found' });
    }

    const now = new Date();
    if (coupon.expiryDate && coupon.expiryDate < now) {
      return res.status(400).json({ message: 'Coupon expired' });
    }

    if (coupon.minOrderValue && totalAmount < coupon.minOrderValue) {
      return res.status(400).json({
        message: `Minimum order of $${coupon.minOrderValue} required`,
      });
    }

    const discount = coupon.discountType === 'percentage'
      ? (totalAmount * coupon.discountValue) / 100
      : Math.min(coupon.discountValue, totalAmount);

    res.json({ valid: true, discount, coupon });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;