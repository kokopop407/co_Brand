import { Link, useParams } from 'react-router-dom';

export default function OrderPage() {
  const { id } = useParams();

  return (
    <section className="form-card">
      <h2 className="section-title">Order placed</h2>
      <p className="muted">Your order has been created successfully.</p>
      <p style={{ marginTop: '16px' }}>
        Order ID: <strong>{id}</strong>
      </p>
      <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
        <Link to="/profile" className="button button--primary">
          View orders
        </Link>
        <Link to="/" className="button">
          Continue shopping
        </Link>
      </div>
    </section>
  );
}
