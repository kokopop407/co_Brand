// src/pages/ProductPage.jsx
// Detailed view for a single product – fetches product data and lets the user add it to the cart

import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/products/${id}`
        );
        setProduct(data);
      } catch (err) {
        setError(
          err.response?.data?.message || err.message || 'Failed to load product'
        );
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!userInfo) {
      alert('Please log in to add items to the cart.');
      return;
    }
    dispatch(
      addToCart({
        product: product._id,
        name: product.name,
        price: product.price,
        qty,
        imageUrl: product.imageUrl,
      })
    );
    alert('Item added to cart');
  };

  if (loading) return <p className="text-center">Loading product…</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;
  if (!product) return null;

  return (
    <div className="max-w-4xl mx-auto p-4 flex flex-col lg:flex-row space-y-6 lg:space-y-0 lg:space-x-8">
      {product.imageUrl && (
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full lg:w-1/2 h-64 object-cover rounded"
        />
      )}
      <div className="flex-1">
        <h2 className="text-3xl font-bold mb-2">{product.name}</h2>
        <p className="text-gray-700 mb-4">{product.description}</p>
        <p className="text-xl font-semibold mb-2">
          ${product.price.toFixed(2)}
        </p>
        <p className="mb-4">
          Rating: {product.rating} ({product.numReviews} reviews)
        </p>
        <div className="flex items-center mb-4">
          <label className="mr-2">Qty:</label>
          <select
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="border rounded p-1"
          >
            {[...Array(product.countInStock).keys()].map((x) => (
              <option key={x + 1} value={x + 1}>
                {x + 1}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={handleAddToCart}
          disabled={product.countInStock === 0}
          className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 disabled:opacity-50"
        >
          {product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
        <Link to="/" className="block mt-4 text-blue-600 hover:underline">
          ← Back to Products
        </Link>
      </div>
    </div>
  );
}
