import { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { addToCart } from '../features/cart/cartSlice';
import { EmptyState, PageError, PageLoading } from '../components/Feedback';
import { getProductImage, getProductImageFallback } from '../utils/productImage';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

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
        const { data } = await axios.get(`${API_BASE}/api/products/${id}`);
        setProduct(data);
      } catch (fetchError) {
        setError(fetchError.response?.data?.message || fetchError.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!userInfo || !product) return;

    dispatch(
      addToCart({
        product: product._id,
        name: product.name,
        price: product.price,
        qty,
        imageUrl: product.imageUrl,
      })
    );
    toast.success(`${product.name} added to cart`);
  };

  if (loading) return <PageLoading label="Loading product..." />;
  if (error) return <PageError message={error} />;
  if (!product) return <EmptyState>Product not found.</EmptyState>;

  return (
    <section className="page-card" style={{ display: 'grid', gap: '24px', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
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
      <div>
        <h2 className="section-title">{product.name}</h2>
        <p className="muted">{product.description}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <p className="muted">Rating: {product.rating} · {product.numReviews} reviews</p>
        <div className="form-group" style={{ maxWidth: '160px', marginTop: '16px' }}>
          <label htmlFor="product-qty">Quantity</label>
          <select id="product-qty" value={qty} onChange={(event) => setQty(Number(event.target.value))}>
            {[...Array(product.countInStock).keys()].map((value) => (
              <option key={value + 1} value={value + 1}>{value + 1}</option>
            ))}
          </select>
        </div>
        <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
          <button type="button" className="button button--primary" onClick={handleAddToCart} disabled={product.countInStock === 0 || !userInfo}>
            {product.countInStock === 0 ? 'Out of stock' : 'Add to cart'}
          </button>
          <Link to="/" className="button">
            Back to products
          </Link>
        </div>
        {!userInfo && <p className="muted" style={{ marginTop: '12px' }}>Log in to save items to your cart.</p>}
      </div>
    </section>
  );
}
