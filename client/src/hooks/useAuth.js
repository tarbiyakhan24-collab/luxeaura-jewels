import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/slices/authSlice';

export function useAuth() {
  const { user, loading, error } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const isAdmin = user?.role === 'admin';
  const signOut = () => dispatch(logout());
  return { user, loading, error, isAdmin, signOut };
}
