import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { Link, Navigate } from 'react-router-dom';
import { EmptyState, PageError, PageLoading } from '../components/Feedback';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function AdminPanel() {
  const { userInfo } = useSelector((state) => state.auth);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ totalSales: 0, totalOrders: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!userInfo?.isAdmin) return;

    const fetchData = async () => {
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      try {
        const [productsResponse, ordersResponse] = await Promise.all([
          axios.get(`${API_BASE}/api/products`, config),
          axios.get(`${API_BASE}/api/orders`, config),
        ]);

        setProducts(productsResponse.data);
        setOrders(ordersResponse.data);
        setStats({
          totalSales: ordersResponse.data.reduce((sum, order) => sum + order.totalPrice, 0),
          totalOrders: ordersResponse.data.length,
        });
      } catch {
        setProducts([]);
        setOrders([]);
        setError('Failed to load admin data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userInfo]);

  if (!userInfo?.isAdmin) return <Navigate to="/login" replace />;
  if (loading) return <PageLoading label="Loading admin dashboard..." />;
  if (error) return <PageError message={error} />;

  return (
    <section className="page-card">
      <h2 className="section-title">Admin dashboard</h2>
      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
        <div className="summary-card" style={{ padding: '16px' }}><strong>Total sales</strong><p className="price" style={{ margin: 0 }}>${stats.totalSales.toFixed(2)}</p></div>
        <div className="summary-card" style={{ padding: '16px' }}><strong>Orders</strong><p className="price" style={{ margin: 0 }}>{stats.totalOrders}</p></div>
        <div className="summary-card" style={{ padding: '16px' }}><strong>Products</strong><p className="price" style={{ margin: 0 }}>{products.length}</p></div>
      </div>

      <div style={{ marginTop: '20px' }}>
        <Link to="/admin/products/new" className="button button--success">Add new product</Link>
      </div>

      <h3 className="section-title" style={{ fontSize: '1.4rem', marginTop: '28px' }}>Products</h3>
      <div className="table-card" style={{ marginBottom: '24px' }}>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>{product.countInStock}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 className="section-title" style={{ fontSize: '1.4rem' }}>Orders</h3>
      <div className="table-card">
        {orders.length === 0 ? (
          <EmptyState>No orders yet.</EmptyState>
        ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Total</th>
              <th>Paid</th>
              <th>Delivered</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id}>
                <td>{order._id.slice(0, 8)}...</td>
                <td>{order.user?.name || 'N/A'}</td>
                <td>${order.totalPrice.toFixed(2)}</td>
                <td>{order.isPaid ? 'Yes' : 'No'}</td>
                <td>{order.isDelivered ? 'Yes' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </div>
    </section>
  );
}
