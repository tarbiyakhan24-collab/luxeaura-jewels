import { useSelector, useDispatch } from 'react-redux';
import { toggleWishlist, selectWishlistItems, selectIsWishlisted } from '../store/slices/wishlistSlice';

export function useWishlist() {
  const dispatch = useDispatch();
  const items = useSelector(selectWishlistItems);
  const isWishlisted = (id) => useSelector(selectIsWishlisted(id));
  return {
    items,
    isWishlisted,
    toggle: (product) => dispatch(toggleWishlist(product)),
  };
}
