import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { register } from '../features/auth/authSlice';

export default function RegisterPage() {
  const [name, setName] = useState('');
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
    dispatch(register({ name, email, password }))
      .unwrap()
      .then(() => toast.success('Account created successfully!'))
      .catch((message) => toast.error(message));
  };

  if (userInfo) return <Navigate to="/" replace />;

  return (
    <div className="form-card">
      <h2 className="section-title">Create your account</h2>
      <p className="muted">Join for faster checkout and order tracking.</p>
      {error && <p className="alert" style={{ marginTop: '16px' }}>{error}</p>}
      <form onSubmit={submitHandler}>
        <div className="form-group">
          <label htmlFor="register-name">Name</label>
          <input id="register-name" type="text" value={name} onChange={(event) => setName(event.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="register-email">Email</label>
          <input id="register-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor="register-password">Password</label>
          <input id="register-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} required />
        </div>
        <button className="button button--primary" type="submit" disabled={loading} style={{ width: '100%', marginTop: '8px' }}>
          {loading ? 'Creating account...' : 'Register'}
        </button>
      </form>
      <p className="muted" style={{ marginTop: '16px' }}>
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </div>
  );
}
