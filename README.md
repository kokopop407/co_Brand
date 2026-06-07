# Coffee E-commerce MERN App

A full-featured e-commerce website for a coffee brand built with the MERN stack.

## Quick Start

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install server dependencies
cd server && npm install

# Install client dependencies
cd ../client && npm install
```

### 2. Configure Environment Variables

**Server (`server/.env`):**
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/coffee-ecommerce
JWT_SECRET=your-jwt-secret-key-change-me
```

**Client (`client/.env`):**
```env
REACT_APP_API_URL=http://localhost:5000
```

### 3. Set Up MongoDB

**Option A: Local MongoDB**
- Install MongoDB Community Edition
- Start the MongoDB service
- The app will connect automatically

**Option B: MongoDB Atlas (Cloud)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster
4. Under "Database Access", add a database user
5. Under "Network Access", add IP `0.0.0.0/0` (or your specific IP)
6. Click "Connect" → "Connect your application"
7. Copy the connection string and replace `MONGO_URI` in `server/.env`

### 4. Seed the Database (Optional)

```bash
cd server
npm run seed
```

This will populate the database with sample coffee products and coupons.

### 5. Run the Application

```bash
# From the root directory
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Admin Credentials

After seeding, you can manually create an admin user or use the MongoDB shell:

```javascript
// In MongoDB shell
db.users.insertOne({
  name: "Admin User",
  email: "admin@coffee.com",
  password: "$2y$10$...", // hashed password
  isAdmin: true
})
```

## Features

- **User Authentication**: JWT-based login/register
- **Product Catalog**: Browse, search, filter by category
- **Shopping Cart**: Add/remove items, update quantities
- **Checkout**: Shipping address, payment method selection
- **Order History**: View past orders in profile
- **Admin Panel**: Manage products, orders, users
- **Coupons**: Discount code support
- **Recommendations**: Popular products, category-based suggestions

## Project Structure

```
coffee-ecommerce/
├── client/           # React frontend
│   ├── src/
│   │   ├── pages/    # Page components
│   │   ├── components/ # Shared components
│   │   └── features/   # Redux slices
│   └── ...
├── server/           # Express backend
│   ├── controllers/  # Route handlers
│   ├── models/       # Mongoose models
│   ├── routes/       # API routes
│   └── ...
└── package.json      # Root config
```

## Available Scripts

- `npm run dev` - Run both client and server
- `npm run server` - Run server only
- `npm run client` - Run client only
- `npm run seed` - Seed database with sample data