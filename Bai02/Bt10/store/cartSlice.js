import { createSelector, createSlice } from '@reduxjs/toolkit';
import { findProduct } from '../data/products';

// Giỏ hàng chỉ lưu mã và số lượng, tên và giá lấy từ danh sách sản phẩm
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    add(state, { payload: id }) {
      const item = state.items.find((i) => i.id === id);
      if (item) item.quantity += 1;
      else state.items.push({ id, quantity: 1 });
    },
    decrease(state, { payload: id }) {
      const item = state.items.find((i) => i.id === id);
      if (item && item.quantity > 1) item.quantity -= 1;
    },
    remove(state, { payload: id }) {
      state.items = state.items.filter((i) => i.id !== id);
    },
    clear(state) {
      state.items = [];
    },
  },
});

export const { add, decrease, remove, clear } = cartSlice.actions;
export default cartSlice.reducer;

export const selectItems = createSelector([(state) => state.cart.items], (items) =>
  items.map((item) => ({ ...findProduct(item.id), quantity: item.quantity }))
);
export const selectCount = (state) => state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectTotal = createSelector([selectItems], (items) => items.reduce((sum, i) => sum + i.price * i.quantity, 0));
