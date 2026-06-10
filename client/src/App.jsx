import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster, toast } from 'react-hot-toast';
import { logout } from './features/auth/authSlice';

import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import AdminPanel from './pages/AdminPanel';
import OrderPage from './pages/OrderPage';

function App() {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    document.documentElement.classList.add('js-enabled');
  }, []);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header__inner">
          <Link to="/" className="brand">
            <span className="brand__mark">C</span>
            <span>
              <strong>Coffee Shop</strong>
              <small>Premium roasted blends</small>
            </span>
          </Link>

          <nav className="app-nav" aria-label="Primary">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              Home
            </NavLink>
            <NavLink to="/cart" className={({ isActive }) => (isActive ? 'active' : '')}>
              Cart
            </NavLink>
            {userInfo ? (
              <>
                <NavLink to="/profile" className={({ isActive }) => (isActive ? 'active' : '')}>
                  {userInfo.name}
                </NavLink>
                {userInfo.isAdmin && (
                  <NavLink to="/admin" className={({ isActive }) => (isActive ? 'active' : '')}>
                    Admin
                  </NavLink>
                )}
                <button
                  type="button"
                  className="button button--ghost"
                  onClick={() => {
                    dispatch(logout());
                    toast.info('You have been logged out');
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Login
                </NavLink>
                <NavLink to="/register" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Register
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/order/:id" element={<OrderPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={12}
        toastOptions={{
          duration: 2400,
          style: {
            borderRadius: '18px',
            padding: '14px 16px',
            background: 'rgba(255, 255, 255, 0.96)',
            color: '#1f2937',
            boxShadow: '0 18px 40px rgba(91, 58, 25, 0.18)',
            border: '1px solid rgba(31, 41, 55, 0.08)',
          },
          success: {
            iconTheme: { primary: '#15803d', secondary: '#ffffff' },
          },
          error: {
            iconTheme: { primary: '#b91c1c', secondary: '#ffffff' },
          },
        }}
      />

      <footer className="app-footer">
        <p>© {new Date().getFullYear()} Coffee Shop. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
