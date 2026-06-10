const asyncHandler = require('express-async-handler');
const Coupon = require('../models/couponModel');

const validateCoupon = asyncHandler(async (req, res) => {
  const { code, totalAmount } = req.body;

  if (!code || typeof totalAmount !== 'number') {
    res.status(400);
    throw new Error('Coupon code and total amount are required');
  }

  const coupon = await Coupon.findOne({ code: code.trim().toUpperCase() });

  if (!coupon || !coupon.isActive) {
    res.status(404);
    throw new Error('Coupon not found');
  }

  const now = new Date();
  if (coupon.expiryDate && coupon.expiryDate < now) {
    res.status(400);
    throw new Error('Coupon expired');
  }

  if (coupon.minOrderValue && totalAmount < coupon.minOrderValue) {
    res.status(400);
    throw new Error(`Minimum order of $${coupon.minOrderValue} required`);
  }

  const discount =
    coupon.discountType === 'percentage'
      ? (totalAmount * coupon.discountValue) / 100
      : Math.min(coupon.discountValue, totalAmount);

  res.json({ valid: true, discount, coupon });
});

module.exports = { validateCoupon };
