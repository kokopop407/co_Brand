import { useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { clearCart } from '../features/cart/cartSlice';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems, totalAmount } = useSelector((state) => state.cart);
  const [name, setName] = useState(userInfo?.name || '');
  const [email, setEmail] = useState(userInfo?.email || '');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('PayPal');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!userInfo) return <Navigate to="/login" replace />;

  const submitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const orderItems = cartItems.map((item) => ({
      product: item.product,
      name: item.name,
      qty: item.qty,
      imageUrl: item.imageUrl,
      price: item.price,
    }));

    try {
      const { data } = await axios.post(
        `${API_BASE}/api/orders`,
        {
          orderItems,
          paymentMethod,
          totalPrice: totalAmount,
          shippingAddress: { name, email, address, city, postalCode, country },
        },
        { headers: { Authorization: `Bearer ${userInfo.token}` } }
      );

      dispatch(clearCart());
      toast.success('Order placed successfully');
      navigate(`/order/${data._id}`);
    } catch (submitError) {
      const message = submitError.response?.data?.message || submitError.message || 'Checkout failed';
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-card" style={{ width: 'min(100%, 640px)' }}>
      <h2 className="section-title">Checkout</h2>
      <p className="muted">Confirm delivery and payment details.</p>
      {error && <p className="alert" style={{ marginTop: '16px' }}>{error}</p>}
      <form onSubmit={submitHandler}>
        <div className="form-group">
          <label htmlFor="checkout-name">Name</label>
          <input id="checkout-name" value={name} onChange={(event) => setName(event.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="checkout-email">Email</label>
          <input id="checkout-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="checkout-address">Shipping Address</label>
          <input id="checkout-address" value={address} onChange={(event) => setAddress(event.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="checkout-city">City</label>
          <input id="checkout-city" value={city} onChange={(event) => setCity(event.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="checkout-postal">Postal code</label>
          <input id="checkout-postal" value={postalCode} onChange={(event) => setPostalCode(event.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="checkout-country">Country</label>
          <input id="checkout-country" value={country} onChange={(event) => setCountry(event.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="checkout-payment">Payment Method</label>
          <select id="checkout-payment" value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)}>
            <option value="PayPal">PayPal</option>
            <option value="Stripe">Stripe</option>
            <option value="COD">Cash on delivery</option>
          </select>
        </div>
        <div className="summary-card" style={{ padding: '16px', marginTop: '8px' }}>
          <strong>Order total: ${totalAmount.toFixed(2)}</strong>
        </div>
        <button
          type="submit"
          disabled={loading || cartItems.length === 0}
          className="button button--primary"
          style={{ width: '100%', marginTop: '16px' }}
        >
          {loading ? 'Processing...' : 'Place order'}
        </button>
        <p className="muted" style={{ marginTop: '12px' }}>
          Need to review items? <Link to="/cart">Return to cart</Link>
        </p>
      </form>
    </section>
  );
}
