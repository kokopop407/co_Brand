// src/pages/CheckoutPage.jsx
// Checkout form – collects shipping info and places the order

import { useSelector, useDispatch } from 'react-redux';
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../features/cart/cartSlice';

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.auth);
  const { cartItems, totalAmount } = useSelector((state) => state.cart);

  const [name, setName] = useState(userInfo?.name || '');
  const [email, setEmail] = useState(userInfo?.email || '');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('PayPal');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const orderItems = cartItems.map((item) => ({
      product: item.product,
      name: item.name,
      quantity: item.qty,
      image: item.imageUrl,
      price: item.price,
    }));

    try {
      const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/orders`,
        { orderItems, paymentMethod, totalPrice: totalAmount, shippingAddress: { name, email, address } },
        config
      );
      dispatch(clearCart());
      navigate(`/order/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!userInfo) {
    return <p className="text-center mt-8">Please log in to checkout.</p>;
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6">Checkout</h2>
      <form onSubmit={submitHandler} className="space-y-4">
        <div>
          <label className="block mb-1">Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full border px-2 py-1" />
        </div>
        <div>
          <label className="block mb-1">Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full border px-2 py-1" />
        </div>
        <div>
          <label className="block mb-1">Shipping Address</label>
          <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} required className="w-full border px-2 py-1" />
        </div>
        <div>
          <label className="block mb-1">Payment Method</label>
          <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} className="w-full border px-2 py-1">
            <option value="PayPal">PayPal</option>
            <option value="Stripe">Stripe</option>
            <option value="COD">Cash on Delivery</option>
          </select>
        </div>
        <div className="border-t pt-4 mt-4">
          <p className="text-xl font-bold">Order Total: ${totalAmount.toFixed(2)}</p>
        </div>
        {error && <p className="text-red-600">{error}</p>}
        <button type="submit" disabled={loading || cartItems.length === 0} className="w-full bg-indigo-600 text-white py-2 rounded disabled:opacity-50">
          {loading ? 'Processing...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
}