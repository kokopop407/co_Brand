// src/pages/ProfilePage.jsx
// Profile page shows user info and order history

import { useSelector, useDispatch } from 'react-redux';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { logout } from '../features/auth/authSlice';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.auth);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (userInfo) {
      const fetchOrders = async () => {
        try {
          const config = {
            headers: { Authorization: `Bearer ${userInfo.token}` },
          };
          const { data } = await axios.get(
            `${process.env.REACT_APP_API_URL}/api/orders/myorders`,
            config
          );
          setOrders(data);
        } catch (err) {
          console.error(err);
        }
      };
      fetchOrders();
    }
  }, [userInfo]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  if (!userInfo) {
    return (
      <div className="text-center mt-8">
        <p>You are not logged in.</p>
        <Link to="/login" className="text-blue-600">Login</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Profile</h2>
      <p className="mb-2"><strong>Name:</strong> {userInfo.name}</p>
      <p className="mb-2"><strong>Email:</strong> {userInfo.email}</p>
      <p className="mb-4"><strong>Role:</strong> {userInfo.isAdmin ? 'Admin' : 'Customer'}</p>
      <button
        onClick={handleLogout}
        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
      >
        Logout
      </button>

      <h3 className="text-xl font-semibold mt-6 mb-2">My Orders</h3>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b">
              <th className="py-2 text-left">ID</th>
              <th className="py-2 text-left">Total</th>
              <th className="py-2 text-left">Paid</th>
              <th className="py-2 text-left">Delivered</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id} className="border-b">
                <td className="py-2">{order._id}</td>
                <td className="py-2">${order.totalPrice.toFixed(2)}</td>
                <td className="py-2">
                  {order.isPaid ? order.paidAt : 'Not paid'}
                </td>
                <td className="py-2">
                  {order.isDelivered ? order.deliveredAt : 'Not delivered'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
