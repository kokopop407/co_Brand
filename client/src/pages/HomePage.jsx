import ProductList from '../components/ProductList';

export default function HomePage() {
  return (
    <section className="page-card">
      <h1 className="section-title">Craft coffee, made simple.</h1>
      <p className="muted" style={{ marginBottom: '24px' }}>
        Explore carefully selected blends, modern brewing tools, and everyday essentials.
      </p>
      <div className="hero-orb hero-orb--left" aria-hidden="true" />
      <div className="hero-orb hero-orb--right" aria-hidden="true" />
      <ProductList />
    </section>
  );
}
