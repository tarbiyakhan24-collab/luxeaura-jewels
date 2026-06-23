import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { Heart, Trash2, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { selectWishlistItems, toggleWishlist } from '../store/slices/wishlistSlice';
import { addToCart, openCart } from '../store/slices/cartSlice';
import { formatPrice } from '../utils/formatPrice';
import { getImageUrl } from '../utils/helpers';
import Breadcrumb from '../components/common/Breadcrumb';
import toast from 'react-hot-toast';

export default function WishlistPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectWishlistItems);

  const moveToCart = (product) => {
    dispatch(addToCart({ product, quantity: 1 }));
    dispatch(toggleWishlist(product));
    dispatch(openCart());
    toast.success('Moved to bag');
  };

  return (
    <div className="pt-32 pb-20 min-h-screen bg-luxury-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Breadcrumb crumbs={[{ label: 'Wishlist' }]} />
        </div>
        <div className="mb-10">
          <p className="section-subtitle mb-2">Saved Pieces</p>
          <h1 className="section-title">My Wishlist</h1>
        </div>

        {items.length === 0 ? (
          <div className="py-24 text-center">
            <Heart size={56} className="mx-auto text-luxury-gray/20 mb-6" />
            <h2 className="font-serif text-3xl text-luxury-dark mb-3">Your wishlist is empty</h2>
            <p className="font-sans text-sm text-luxury-gray mb-8">Save your favourite pieces to come back to them later</p>
            <Link to="/shop" className="btn-gold px-10 py-4 text-xs tracking-widest uppercase inline-block">Explore Collection</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((item, i) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                className="group relative"
              >
                <Link to={`/product/${item._id}`} className="block">
                  <div className="relative overflow-hidden aspect-product bg-luxury-cream">
                    <img src={getImageUrl(item.images?.[0])} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                </Link>
                <div className="pt-3">
                  <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-gold-600">{item.category}</p>
                  <Link to={`/product/${item._id}`} className="font-serif text-base text-luxury-dark hover:text-gold-500 transition-colors mt-1 block">{item.name}</Link>
                  <p className="font-serif text-lg text-luxury-dark mt-1">{formatPrice(item.price)}</p>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => moveToCart(item)}
                      disabled={item.stock === 0}
                      className="flex-1 btn-dark py-2.5 text-xs tracking-widest uppercase flex items-center justify-center gap-1.5 disabled:opacity-40"
                    >
                      <ShoppingBag size={13} /> Add to Bag
                    </button>
                    <button
                      onClick={() => dispatch(toggleWishlist(item))}
                      className="w-10 h-10 border border-luxury-gray/20 flex items-center justify-center text-luxury-gray hover:text-red-500 hover:border-red-300 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
