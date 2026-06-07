// server/routes/authRoutes.js
// Authentication related routes

const express = require('express');
const { registerUser, authUser, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// Register new user
router.post('/register', registerUser);

// Login existing user
router.post('/login', authUser);

// Get logged‑in user profile (protected)
router.get('/profile', protect, getUserProfile);

module.exports = router;
