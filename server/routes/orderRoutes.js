// server/routes/orderRoutes.js
// Order routes – protected endpoints

const express = require('express');
const {
  addOrderItems,
  getOrderById,
  getMyOrders,
  getOrders,
  updateOrderToPaid,
  updateOrderToDelivered,
} = require('../controllers/orderController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

// Create new order (logged‑in user)
router.post('/', protect, addOrderItems);

// Get logged‑in user's orders
router.get('/myorders', protect, getMyOrders);

// Get a specific order – owner or admin
router.get('/:id', protect, getOrderById);

// Admin can view all orders
router.get('/', protect, admin, getOrders);

// Mark order as paid (user who placed it)
router.put('/:id/pay', protect, updateOrderToPaid);

// Admin can mark as delivered
router.put('/:id/deliver', protect, admin, updateOrderToDelivered);

module.exports = router;
