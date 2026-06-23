import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { addToCart, openCart } from '../../store/slices/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../../store/slices/wishlistSlice';
import { formatPrice } from '../../utils/formatPrice';
import { getImageUrl } from '../../utils/helpers';
import StarRating from '../common/StarRating';
import toast from 'react-hot-toast';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [hoverImg, setHoverImg] = useState(false);
  const isWishlisted = useSelector(selectIsWishlisted(product._id));

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (product.stock === 0) return;
    dispatch(addToCart({ product, quantity: 1 }));
    dispatch(openCart());
    toast.success(`${product.name} added to bag`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    dispatch(toggleWishlist(product));
    toast(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist', {
      icon: isWishlisted ? '💔' : '💛',
    });
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link to={`/product/${product._id}`} className="group block product-card">
      {/* Image container */}
      <div
        className="relative overflow-hidden aspect-product bg-luxury-cream"
        onMouseEnter={() => setHoverImg(true)}
        onMouseLeave={() => setHoverImg(false)}
      >
        <img
          src={getImageUrl(hoverImg && product.images?.[1] ? product.images[1] : product.images?.[0])}
          alt={product.name}
          className="w-full h-full object-cover product-image transition-all duration-700"
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.newArrival && (
            <span className="badge-gold text-[9px]">New</span>
          )}
          {product.bestSeller && (
            <span className="bg-luxury-dark text-gold-400 px-2.5 py-1 text-[9px] font-sans font-semibold tracking-widest uppercase">Bestseller</span>
          )}
          {discount > 0 && (
            <span className="bg-red-600 text-white px-2.5 py-1 text-[9px] font-sans font-semibold tracking-widest uppercase">-{discount}%</span>
          )}
        </div>

        {/* Action buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 transform translate-x-8 group-hover:translate-x-0 transition-transform duration-300">
          <button
            onClick={handleWishlist}
            className={`w-8 h-8 flex items-center justify-center shadow-soft transition-all ${
              isWishlisted ? 'bg-gold-500 text-luxury-dark' : 'bg-white text-luxury-dark hover:bg-gold-50 hover:text-gold-500'
            }`}
          >
            <Heart size={14} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>
          <Link
            to={`/product/${product._id}`}
            className="w-8 h-8 bg-white flex items-center justify-center shadow-soft text-luxury-dark hover:bg-gold-50 hover:text-gold-500 transition-all"
            onClick={(e) => e.stopPropagation()}
          >
            <Eye size={14} />
          </Link>
        </div>

        {/* Add to bag overlay */}
        <div className="absolute bottom-0 left-0 right-0 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`w-full py-3.5 flex items-center justify-center gap-2 font-sans text-xs tracking-widest uppercase font-semibold transition-colors ${
              product.stock === 0
                ? 'bg-luxury-gray/50 text-white cursor-not-allowed'
                : 'bg-luxury-dark text-gold-400 hover:bg-gold-500 hover:text-luxury-dark'
            }`}
          >
            <ShoppingBag size={14} />
            {product.stock === 0 ? 'Out of Stock' : 'Add to Bag'}
          </button>
        </div>

        {/* Out of stock overlay */}
        {product.stock === 0 && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="font-sans text-xs tracking-widest uppercase text-luxury-gray border border-luxury-gray/30 px-4 py-2">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="pt-4 pb-2">
        <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-luxury-gray mb-1">{product.category}</p>
        <h3 className="font-serif text-base text-luxury-dark group-hover:text-gold-600 transition-colors line-clamp-1">
          {product.name}
        </h3>
        {product.material && (
          <p className="font-sans text-xs text-luxury-gray/70 mt-0.5">{product.material}</p>
        )}
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-baseline gap-2">
            <span className="price-luxury text-lg">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="price-original">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
        </div>
        <div className="mt-1.5">
          <StarRating rating={product.rating} numReviews={product.numReviews} size={11} />
        </div>
      </div>
    </Link>
  );
}
