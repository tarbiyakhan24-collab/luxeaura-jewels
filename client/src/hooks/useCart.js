import { useSelector, useDispatch } from 'react-redux';
import { addToCart, removeFromCart, updateQuantity, clearCart, toggleCart, selectCartItems, selectCartCount, selectCartTotal } from '../store/slices/cartSlice';

export function useCart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const count = useSelector(selectCartCount);
  const total = useSelector(selectCartTotal);
  return {
    items, count, total,
    add: (product, quantity = 1) => dispatch(addToCart({ product, quantity })),
    remove: (id) => dispatch(removeFromCart(id)),
    update: (id, quantity) => dispatch(updateQuantity({ id, quantity })),
    clear: () => dispatch(clearCart()),
    toggle: () => dispatch(toggleCart()),
  };
}
