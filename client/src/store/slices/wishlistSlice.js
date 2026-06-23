import { createSlice } from '@reduxjs/toolkit';

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: [] },
  reducers: {
    toggleWishlist(state, action) {
      const product = action.payload;
      const idx = state.items.findIndex((i) => i._id === product._id);
      if (idx >= 0) {
        state.items.splice(idx, 1);
      } else {
        state.items.push(product);
      }
      localStorage.setItem('luxeaura_wishlist', JSON.stringify(state.items));
    },
    clearWishlist(state) {
      state.items = [];
      localStorage.removeItem('luxeaura_wishlist');
    },
    loadWishlistFromStorage(state) {
      const wishlist = localStorage.getItem('luxeaura_wishlist');
      if (wishlist) state.items = JSON.parse(wishlist);
    },
  },
});

export const { toggleWishlist, clearWishlist, loadWishlistFromStorage } = wishlistSlice.actions;
export const selectWishlistItems = (state) => state.wishlist.items;
export const selectIsWishlisted = (id) => (state) => state.wishlist.items.some((i) => i._id === id);
export default wishlistSlice.reducer;
