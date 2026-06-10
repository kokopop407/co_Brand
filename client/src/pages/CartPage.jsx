import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { removeFromCart, updateQty } from '../features/cart/cartSlice';
import { EmptyState } from '../components/Feedback';
import { getProductImage, getProductImageFallback } from '../utils/productImage';

export default function CartPage() {
  const dispatch = useDispatch();
  const { cartItems, totalAmount } = useSelector((state) => state.cart);

  const handleQtyChange = (itemId, newQty) => {
    if (newQty < 1) return;
    dispatch(updateQty({ itemId, qty: newQty }));
    toast.info('Cart quantity updated');
  };

  return (
    <section className="page-card">
      <h2 className="section-title">Your cart</h2>
      {cartItems.length === 0 ? (
        <EmptyState>
          Your cart is empty. <Link to="/">Browse coffee</Link>
        </EmptyState>
      ) : (
        <>
          <div className="grid" style={{ gap: '16px' }}>
            {cartItems.map((item) => (
              <article key={item.product} className="product-card" style={{ padding: '16px', flexDirection: 'row', alignItems: 'center', gap: '16px' }}>
                {getProductImage(item) && (
                  <img
                    src={getProductImage(item)}
                    alt={item.name}
                    className="product-card__image"
                    style={{ width: '96px', marginBottom: 0, flexShrink: 0 }}
                    onError={(event) => {
                      const fallback = getProductImageFallback(item.name);
                      if (fallback && event.currentTarget.src !== fallback) {
                        event.currentTarget.src = fallback;
                      }
                    }}
                  />
                )}
                <div style={{ flex: 1 }}>
                  <h3 className="product-card__title">{item.name}</h3>
                  <p className="muted">${item.price.toFixed(2)}</p>
                </div>
                <div className="form-group" style={{ width: '96px', margin: 0 }}>
                  <label htmlFor={`qty-${item.product}`} className="muted">Qty</label>
                  <input
                    id={`qty-${item.product}`}
                    type="number"
                    min="1"
                    value={item.qty}
                    onChange={(event) => handleQtyChange(item.product, Number(event.target.value))}
                  />
                </div>
                <button
                  type="button"
                  className="button button--danger"
                  onClick={() => {
                    dispatch(removeFromCart(item.product));
                    toast.success('Item removed from cart');
                  }}
                >
                  Remove
                </button>
              </article>
            ))}
          </div>
          <div className="summary-card" style={{ marginTop: '20px', padding: '20px', display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'center' }}>
            <strong>Total: ${totalAmount.toFixed(2)}</strong>
            <Link to="/checkout" className="button button--primary">
              Proceed to checkout
            </Link>
          </div>
        </>
      )}
    </section>
  );
}
