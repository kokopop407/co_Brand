import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { login } from '../features/auth/authSlice';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, userInfo } = useSelector((state) => state.auth);

  useEffect(() => {
    if (userInfo) navigate('/');
  }, [navigate, userInfo]);

  const submitHandler = (event) => {
    event.preventDefault();
    dispatch(login({ email, password }))
      .unwrap()
      .then(() => toast.success('Welcome back!'))
      .catch((message) => toast.error(message));
  };

  if (userInfo) return <Navigate to="/" replace />;

  return (
    <div className="form-card">
      <h2 className="section-title">Welcome back</h2>
      <p className="muted">Sign in to save your cart and track orders.</p>
      {error && <p className="alert" style={{ marginTop: '16px' }}>{error}</p>}
      <form onSubmit={submitHandler}>
        <div className="form-group">
          <label htmlFor="login-email">Email</label>
          <input id="login-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="login-password">Password</label>
          <input id="login-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </div>
        <button className="button button--primary" type="submit" disabled={loading} style={{ width: '100%', marginTop: '8px' }}>
          {loading ? 'Signing in...' : 'Login'}
        </button>
      </form>
      <p className="muted" style={{ marginTop: '16px' }}>
        New here? <Link to="/register">Create an account</Link>
      </p>
    </div>
  );
}
