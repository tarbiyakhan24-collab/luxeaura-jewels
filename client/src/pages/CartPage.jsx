import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { selectCartItems, selectCartTotal, removeFromCart, updateQuantity, clearCart } from '../store/slices/cartSlice';
import { formatPrice } from '../utils/formatPrice';
import { getImageUrl } from '../utils/helpers';
import Button from '../components/common/Button';
import Breadcrumb from '../components/common/Breadcrumb';

const TAX_RATE = 0.18;
const FREE_SHIPPING_THRESHOLD = 50000;

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartTotal);
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 999;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;

  return (
    <div className="pt-32 pb-20 min-h-screen bg-luxury-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Breadcrumb crumbs={[{ label: 'Shopping Bag' }]} />
        </div>

        <div className="mb-10">
          <p className="section-subtitle mb-2">Your Selection</p>
          <h1 className="section-title">Shopping Bag</h1>
        </div>

        {items.length === 0 ? (
          <div className="py-24 text-center">
            <ShoppingBag size={56} className="mx-auto text-luxury-gray/20 mb-6" />
            <h2 className="font-serif text-3xl text-luxury-dark mb-3">Your bag is empty</h2>
            <p className="font-sans text-sm text-luxury-gray mb-8">Discover our exquisite collection and find the perfect piece</p>
            <Link to="/shop" className="btn-gold px-10 py-4 text-xs tracking-widest uppercase inline-block">
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Items list */}
            <div className="lg:col-span-2 space-y-6">
              {items.map((item, i) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                  className="flex gap-5 border-b border-luxury-gray/10 pb-6"
                >
                  <Link to={`/product/${item._id}`} className="flex-shrink-0">
                    <img src={getImageUrl(item.images?.[0])} alt={item.name} className="w-24 h-28 sm:w-28 sm:h-32 object-cover" />
                  </Link>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between gap-2">
                      <div>
                        <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-gold-600 mb-1">{item.category}</p>
                        <Link to={`/product/${item._id}`} className="font-serif text-lg text-luxury-dark hover:text-gold-500 transition-colors">{item.name}</Link>
                        {item.material && <p className="font-sans text-xs text-luxury-gray mt-1">{item.material}</p>}
                      </div>
                      <button onClick={() => dispatch(removeFromCart(item._id))} className="text-luxury-gray/50 hover:text-red-500 transition-colors flex-shrink-0">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-luxury-gray/20">
                        <button onClick={() => item.quantity <= 1 ? dispatch(removeFromCart(item._id)) : dispatch(updateQuantity({ id: item._id, quantity: item.quantity - 1 }))} className="w-9 h-9 flex items-center justify-center hover:bg-luxury-cream transition-colors text-lg font-light">−</button>
                        <span className="w-9 text-center font-sans text-sm">{item.quantity}</span>
                        <button onClick={() => item.quantity < item.stock && dispatch(updateQuantity({ id: item._id, quantity: item.quantity + 1 }))} disabled={item.quantity >= item.stock} className="w-9 h-9 flex items-center justify-center hover:bg-luxury-cream transition-colors text-lg font-light disabled:opacity-30">+</button>
                      </div>
                      <span className="font-serif text-xl text-luxury-dark">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </motion.div>
              ))}

              <div className="flex justify-between items-center pt-2">
                <button onClick={() => dispatch(clearCart())} className="font-sans text-xs tracking-widest uppercase text-luxury-gray hover:text-red-500 transition-colors flex items-center gap-2">
                  <Trash2 size={13} /> Clear Bag
                </button>
                <Link to="/shop" className="font-sans text-xs tracking-widest uppercase text-luxury-dark hover:text-gold-500 transition-colors flex items-center gap-2">
                  Continue Shopping <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {/* Summary */}
            <div>
              <div className="border border-luxury-gray/10 p-8 sticky top-32">
                <h2 className="font-serif text-2xl text-luxury-dark mb-8">Order Summary</h2>

                <div className="space-y-4 border-b border-luxury-gray/10 pb-6 mb-6">
                  <div className="flex justify-between font-sans text-sm text-luxury-gray">
                    <span>Subtotal ({items.reduce((a, i) => a + i.quantity, 0)} items)</span>
                    <span className="text-luxury-dark">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between font-sans text-sm text-luxury-gray">
                    <span>Shipping</span>
                    <span className={shipping === 0 ? 'text-green-600' : 'text-luxury-dark'}>
                      {shipping === 0 ? 'FREE' : formatPrice(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between font-sans text-sm text-luxury-gray">
                    <span>GST (18%)</span>
                    <span className="text-luxury-dark">{formatPrice(tax)}</span>
                  </div>
                </div>

                {subtotal < FREE_SHIPPING_THRESHOLD && (
                  <div className="flex items-start gap-2 mb-6 p-3 bg-gold-50 border border-gold-200">
                    <Tag size={14} className="text-gold-600 mt-0.5 flex-shrink-0" />
                    <p className="font-sans text-xs text-gold-800">
                      Add {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for free shipping
                    </p>
                  </div>
                )}

                <div className="flex justify-between font-serif text-xl text-luxury-dark mb-8">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>

                <Button onClick={() => navigate('/checkout')} fullWidth size="lg">
                  Proceed to Checkout <ArrowRight size={14} />
                </Button>

                <div className="mt-6 flex items-center justify-center gap-4">
                  {['visa', 'mastercard', 'upi', 'cod'].map((method) => (
                    <span key={method} className="font-sans text-[9px] uppercase tracking-widest text-luxury-gray border border-luxury-gray/20 px-2 py-1">{method}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
