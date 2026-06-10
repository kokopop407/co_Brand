// server/controllers/productController.js
// CRUD operations for coffee products

const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');

// @desc    Fetch all products (with optional search/pagination)
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.query.keyword) {
    filter.name = { $regex: req.query.keyword, $options: 'i' };
  }

  if (req.query.category) {
    filter.category = req.query.category;
  }

  if (req.query.featured === 'true') {
    filter.featured = true;
  }

  const products = await Product.find(filter)
    .sort({ featured: -1, createdAt: -1 })
    .lean();
  res.json(products);
});

// @desc    Fetch single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Create a new product (admin only)
// @route   POST /api/products
// @access  Private/Admin
const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, imageUrl, category, countInStock, featured } =
    req.body;

  if (!name || typeof price !== 'number') {
    res.status(400);
    throw new Error('Name and price are required');
  }

  const product = new Product({
    name,
    description,
    price,
    imageUrl,
    category,
    countInStock: countInStock || 0,
    featured: featured || false,
  });

  const created = await product.save();
  res.status(201).json(created);
});

// @desc    Update an existing product (admin only)
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = asyncHandler(async (req, res) => {
  const {
    name,
    description,
    price,
    imageUrl,
    category,
    countInStock,
    featured,
  } = req.body;

  const product = await Product.findById(req.params.id);

  if (product) {
    if (name !== undefined) product.name = name;
    if (description !== undefined) product.description = description;
    if (price !== undefined) product.price = price;
    if (imageUrl !== undefined) product.imageUrl = imageUrl;
    if (category !== undefined) product.category = category;
    if (countInStock !== undefined) product.countInStock = countInStock;
    if (featured !== undefined) product.featured = featured;

    const updated = await product.save();
    res.json(updated);
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

// @desc    Delete a product (admin only)
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (product) {
    await product.deleteOne();
    res.json({ message: 'Product removed' });
  } else {
    res.status(404);
    throw new Error('Product not found');
  }
});

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
