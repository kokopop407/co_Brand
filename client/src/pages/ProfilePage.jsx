import { useEffect, useState } from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { logout } from '../features/auth/authSlice';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo } = useSelector((state) => state.auth);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!userInfo) return;

    const fetchOrders = async () => {
      try {
        const { data } = await axios.get(`${API_BASE}/api/orders/myorders`, {
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
        setOrders(data);
      } catch {
        setOrders([]);
      }
    };

    fetchOrders();
  }, [userInfo]);

  if (!userInfo) return <Navigate to="/login" replace />;

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <section className="page-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <h2 className="section-title">Profile</h2>
          <p className="muted">{userInfo.email}</p>
        </div>
        <button type="button" className="button button--danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', marginTop: '20px' }}>
        <div className="summary-card" style={{ padding: '16px' }}>
          <strong>Name</strong>
          <p className="muted" style={{ margin: 0 }}>{userInfo.name}</p>
        </div>
        <div className="summary-card" style={{ padding: '16px' }}>
          <strong>Role</strong>
          <p className="muted" style={{ margin: 0 }}>{userInfo.isAdmin ? 'Admin' : 'Customer'}</p>
        </div>
      </div>

      <h3 className="section-title" style={{ fontSize: '1.4rem', marginTop: '28px' }}>My orders</h3>
      {orders.length === 0 ? (
        <p className="empty-state">No orders yet. <Link to="/">Start shopping</Link></p>
      ) : (
        <div className="table-card">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Total</th>
                <th>Paid</th>
                <th>Delivered</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>{order._id}</td>
                  <td>${order.totalPrice.toFixed(2)}</td>
                  <td>{order.isPaid ? order.paidAt : 'Not paid'}</td>
                  <td>{order.isDelivered ? order.deliveredAt : 'Not delivered'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
