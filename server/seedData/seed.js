// server/seedData/seed.js
// Seed script to populate the database with sample coffee products

const mongoose = require('mongoose');
const Product = require('../models/Product');
const Coupon = require('../models/couponModel');
const dotenv = require('dotenv');
const connectDB = require('../config/db');

dotenv.config();
connectDB();

const coffeeProducts = [
  {
    name: 'Premium Colombian Blend',
    description: 'Rich and aromatic Colombian coffee with notes of caramel and chocolate. Perfect for pour-over brewing.',
    price: 18.99,
    category: 'beans',
    imageUrl: '/products/colombian-blend.jpg',
    countInStock: 25,
    rating: 4.8,
    numReviews: 120,
    featured: true,
  },
  {
    name: 'Ethiopian Yirgacheffe',
    description: 'Floral and fruity Ethiopian coffee with bergamot and citrus notes. A specialty pour-over favorite.',
    price: 22.99,
    category: 'beans',
    imageUrl: '/products/yirgacheffe.jpg',
    countInStock: 15,
    rating: 4.9,
    numReviews: 89,
  },
  {
    name: 'Italian Roast Ground',
    description: 'Bold and intense Italian-style roast, perfect for espresso. Dark chocolate and nutty flavors.',
    price: 14.99,
    category: 'ground',
    imageUrl: '/products/italian-roast.jpg',
    countInStock: 40,
    rating: 4.5,
    numReviews: 156,
  },
  {
    name: 'Cold Brew Concentrate',
    description: 'Smooth and low-acid cold brew concentrate. Makes 8 servings. Ready to drink or dilute.',
    price: 12.99,
    category: 'ready-to-drink',
    imageUrl: '/products/cold-brew.jpg',
    countInStock: 30,
    rating: 4.6,
    numReviews: 203,
  },
  {
    name: 'Vanilla Cream Flavored',
    description: 'Naturally flavored with real vanilla cream. Sweet and creamy without artificial additives.',
    price: 16.99,
    category: 'flavored',
    imageUrl: '/products/colombian-blend.jpg',
    countInStock: 20,
    rating: 4.4,
    numReviews: 78,
  },
  {
    name: 'Decaf Swiss Water Process',
    description: '100% caffeine-free Swiss Water Process decaf. Clean and balanced flavor profile.',
    price: 19.99,
    category: 'decaf',
    imageUrl: '/products/yirgacheffe.jpg',
    countInStock: 18,
    rating: 4.3,
    numReviews: 67,
  },
  {
    name: 'Dark Roast Espresso Beans',
    description: 'Our signature dark roast for espresso enthusiasts. Full-bodied with intense cocoa notes.',
    price: 21.99,
    category: 'beans',
    imageUrl: '/products/italian-roast.jpg',
    countInStock: 35,
    rating: 4.7,
    numReviews: 134,
  },
  {
    name: 'Single Origin Sumatra',
    description: 'Earthy and spicy Sumatran coffee with herbal undertones. Perfect for French press.',
    price: 24.99,
    category: 'single-origin',
    imageUrl: '/products/cold-brew.jpg',
    countInStock: 12,
    rating: 4.8,
    numReviews: 52,
  },
];

const coupons = [
  { code: 'WELCOME10', discountType: 'percentage', discountValue: 10, minOrderValue: 30, isActive: true },
  { code: 'COFFEE20', discountType: 'percentage', discountValue: 20, minOrderValue: 50, isActive: true },
  { code: 'FREESHIP', discountType: 'fixed', discountValue: 5, minOrderValue: 40, isActive: true },
];

const importData = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(coffeeProducts);
    console.log('Products seeded successfully');

    await Coupon.deleteMany();
    await Coupon.insertMany(coupons);
    console.log('Coupons seeded successfully');

    mongoose.connection.close();
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();
