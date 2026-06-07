// src/pages/AdminPanel.jsx
// Admin dashboard – product/order/user management

import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function AdminPanel() {
  const { userInfo } = useSelector((state) => state.auth);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [stats, setStats] = useState({ totalSales: 0, totalOrders: 0 });

  useEffect(() => {
    if (userInfo && userInfo.isAdmin) {
      const fetchData = async () => {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        try {
          const prodRes = await axios.get(`${process.env.REACT_APP_API_URL}/api/products`, config);
          setProducts(prodRes.data);
          const orderRes = await axios.get(`${process.env.REACT_APP_API_URL}/api/orders`, config);
          setOrders(orderRes.data);
          const totalSales = orderRes.data.reduce((sum, o) => sum + o.totalPrice, 0);
          setStats({ totalSales, totalOrders: orderRes.data.length });
        } catch (err) {
          console.error(err);
        }
      };
      fetchData();
    }
  }, [userInfo]);

  if (!userInfo || !userInfo.isAdmin) {
    return (
      <div className="text-center mt-8">
        <p>Access denied. Admin login required.</p>
        <Link to="/login" className="text-blue-600">Login as Admin</Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="border p-4 rounded">
          <h3 className="text-lg font-semibold">Total Sales</h3>
          <p className="text-2xl">${stats.totalSales.toFixed(2)}</p>
        </div>
        <div className="border p-4 rounded">
          <h3 className="text-lg font-semibold">Orders</h3>
          <p className="text-2xl">{stats.totalOrders}</p>
        </div>
        <div className="border p-4 rounded">
          <h3 className="text-lg font-semibold">Products</h3>
          <p className="text-2xl">{products.length}</p>
        </div>
      </div>

      <div className="mb-6">
        <Link
          to="/admin/products/new"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Add New Product
        </Link>
      </div>

      <h3 className="text-xl font-semibold mb-2">Products</h3>
      <table className="w-full border-collapse mb-6">
        <thead>
          <tr className="border-b">
            <th className="py-2 text-left">Name</th>
            <th className="py-2 text-left">Price</th>
            <th className="py-2 text-left">Stock</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p._id} className="border-b">
              <td className="py-2">{p.name}</td>
              <td className="py-2">${p.price.toFixed(2)}</td>
              <td className="py-2">{p.countInStock}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3 className="text-xl font-semibold mb-2">Orders</h3>
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b">
            <th className="py-2 text-left">ID</th>
            <th className="py-2 text-left">User</th>
            <th className="py-2 text-left">Total</th>
            <th className="py-2 text-left">Paid</th>
            <th className="py-2 text-left">Delivered</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o._id} className="border-b">
              <td className="py-2">{o._id.substring(0, 8)}…</td>
              <td className="py-2">{o.user?.name || 'N/A'}</td>
              <td className="py-2">${o.totalPrice.toFixed(2)}</td>
              <td className="py-2">{o.isPaid ? 'Yes' : 'No'}</td>
              <td className="py-2">{o.isDelivered ? 'Yes' : 'No'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
