// src/components/ProductList.jsx
// Fetches product data from the backend and displays a responsive grid

import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(
          `${process.env.REACT_APP_API_URL}/api/products`
        );
        setProducts(data);
      } catch (err) {
        setError(
          err.response?.data?.message || err.message || 'Failed to load products'
        );
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <p className="text-center">Loading products…</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  if (products.length === 0)
    return <p className="text-center">No products found.</p>;

  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <div
          key={product._id}
          className="border rounded-lg p-4 flex flex-col"
        >
          {product.imageUrl && (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="h-48 w-full object-cover mb-4 rounded"
            />
          )}
          <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
          <p className="text-gray-700 flex-grow">{product.description}</p>
          <p className="mt-2 font-bold">${product.price.toFixed(2)}</p>
          <Link
            to={`/product/${product._id}`}
            className="mt-4 inline-block bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 text-center"
          >
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
}
