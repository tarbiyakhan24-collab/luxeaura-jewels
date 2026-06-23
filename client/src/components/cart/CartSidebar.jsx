import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag } from 'lucide-react';
import { selectCartItems, selectCartTotal, selectCartOpen, closeCart } from '../../store/slices/cartSlice';
import CartItem from './CartItem';
import { formatPrice } from '../../utils/formatPrice';

export default function CartSidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const total = useSelector(selectCartTotal);
  const isOpen = useSelector(selectCartOpen);

  const handleCheckout = () => {
    dispatch(closeCart());
    navigate('/checkout');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-luxury-black/60 backdrop-blur-sm z-50"
            onClick={() => dispatch(closeCart())}
          />
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[420px] bg-luxury-white z-50 flex flex-col shadow-luxury"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-luxury-gray/10">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-gold-500" />
                <div>
                  <h2 className="font-serif text-lg text-luxury-dark">Shopping Bag</h2>
                  <p className="font-sans text-xs text-luxury-gray">{items.length} {items.length === 1 ? 'item' : 'items'}</p>
                </div>
              </div>
              <button onClick={() => dispatch(closeCart())} className="p-2 hover:text-gold-500 transition-colors text-luxury-gray">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <ShoppingBag size={48} className="text-luxury-gray/30 mb-4" />
                  <p className="font-serif text-xl text-luxury-dark mb-2">Your bag is empty</p>
                  <p className="font-sans text-sm text-luxury-gray mb-6">Add exquisite pieces to your collection</p>
                  <Link
                    to="/shop"
                    onClick={() => dispatch(closeCart())}
                    className="btn-gold px-8 py-3 text-xs tracking-widest uppercase inline-block"
                  >
                    Explore Collection
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => <CartItem key={item._id} item={item} />)}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-luxury-gray/10 px-6 py-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-sans text-sm text-luxury-gray tracking-widest uppercase">Subtotal</span>
                  <span className="font-serif text-xl text-luxury-dark">{formatPrice(total)}</span>
                </div>
                <p className="font-sans text-xs text-luxury-gray">Shipping & taxes calculated at checkout</p>
                <button onClick={handleCheckout} className="btn-gold w-full py-4 text-xs tracking-widest uppercase">
                  Proceed to Checkout
                </button>
                <Link to="/cart" onClick={() => dispatch(closeCart())} className="block text-center font-sans text-xs tracking-widest uppercase text-luxury-gray hover:text-gold-500 transition-colors">
                  View Full Bag
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
