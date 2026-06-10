import { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { EmptyState, PageError, PageLoading } from './Feedback';
import { getProductImage, getProductImageFallback } from '../utils/productImage';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(`${API_BASE}/api/products`);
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

  if (loading) return <PageLoading label="Loading products..." />;
  if (error) return <PageError message={error} />;
  if (products.length === 0) return <EmptyState>No products found.</EmptyState>;

  return (
    <div className="grid products">
      {products.map((product) => (
        <article key={product._id} className="product-card">
          {getProductImage(product) && (
            <img
              src={getProductImage(product)}
              alt={product.name}
              className="product-card__image"
              onError={(event) => {
                const fallback = getProductImageFallback(product.name);
                if (fallback && event.currentTarget.src !== fallback) {
                  event.currentTarget.src = fallback;
                }
              }}
            />
          )}
          <h3 className="product-card__title">{product.name}</h3>
          <p className="product-card__description">{product.description}</p>
          <p className="price">${product.price.toFixed(2)}</p>
          <Link to={`/product/${product._id}`} className="button button--primary">
            View Details
          </Link>
        </article>
      ))}
    </div>
  );
}
