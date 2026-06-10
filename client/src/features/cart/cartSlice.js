import { createSlice } from '@reduxjs/toolkit';

const CART_STORAGE_KEY = 'cartItems';

const readStorage = () => {
  try {
    const value = localStorage.getItem(CART_STORAGE_KEY);
    return value ? JSON.parse(value) : [];
  } catch {
    return [];
  }
};

const persistCart = (items) => {
  try {
    if (items.length > 0) {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } else {
      localStorage.removeItem(CART_STORAGE_KEY);
    }
  } catch {
    // ignore storage failures
  }
};

const initialState = {
  cartItems: readStorage(),
  totalAmount: 0,
};

const recalculateTotals = (state) => {
  state.totalAmount = state.cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const item = action.payload;
      const existing = state.cartItems.find((entry) => entry.product === item.product);

      if (existing) {
        existing.qty = item.qty;
      } else {
        state.cartItems.push(item);
      }

      recalculateTotals(state);
      persistCart(state.cartItems);
    },
    removeFromCart(state, action) {
      state.cartItems = state.cartItems.filter((item) => item.product !== action.payload);
      recalculateTotals(state);
      persistCart(state.cartItems);
    },
    clearCart(state) {
      state.cartItems = [];
      state.totalAmount = 0;
      persistCart(state.cartItems);
    },
    updateQty(state, action) {
      const { itemId, qty } = action.payload;
      const item = state.cartItems.find((entry) => entry.product === itemId);

      if (item) {
        item.qty = qty;
        recalculateTotals(state);
        persistCart(state.cartItems);
      }
    },
  },
});

export const { addToCart, removeFromCart, clearCart, updateQty } = cartSlice.actions;
export default cartSlice.reducer;
