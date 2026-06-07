// src/pages/CartPage.jsx
// Shopping cart page – displays cart items, allows quantity updates, and navigates to checkout

import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFromCart, updateQty } from '../features/cart/cartSlice';

export default function CartPage() {
  const dispatch = useDispatch();
  const { cartItems, totalAmount } = useSelector((state) => state.cart);

  const handleQtyChange = (itemId, newQty) => {
    if (newQty < 1) return;
    dispatch(updateQty({ itemId, qty: newQty }));
  };

  const handleRemove = (itemId) => {
    dispatch(removeFromCart(itemId));
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>
          Your cart is empty. <Link to="/" className="text-blue-600">Shop now</Link>
        </p>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.product}
                className="flex items-center gap-4 border p-4 rounded"
              >
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                )}
                <div className="flex-1">
                  <h3 className="font-semibold">{item.name}</h3>
                  <p className="text-gray-700">${item.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-sm">Qty:</label>
                  <input
                    type="number"
                    min="1"
                    value={item.qty}
                    onChange={(e) =>
                      handleQtyChange(item.product, Number(e.target.value))
                    }
                    className="w-16 border px-1 py-1 rounded"
                  />
                </div>
                <button
                  onClick={() => handleRemove(item.product)}
                  className="text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t pt-4 flex justify-between items-center">
            <span className="text-xl font-bold">Total: ${totalAmount.toFixed(2)}</span>
            <Link
              to="/checkout"
              className="bg-indigo-600 text-white py-2 px-6 rounded hover:bg-indigo-700"
            >
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
