import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Share2, Shield, Truck, RefreshCw, Star } from 'lucide-react';
import { fetchProductById } from '../store/slices/productSlice';
import { addToCart, openCart } from '../store/slices/cartSlice';
import { toggleWishlist, selectIsWishlisted } from '../store/slices/wishlistSlice';
import ProductImageGallery from '../components/products/ProductImageGallery';
import StarRating from '../components/common/StarRating';
import Breadcrumb from '../components/common/Breadcrumb';
import LoadingSpinner from '../components/common/LoadingSpinner';
import Button from '../components/common/Button';
import { formatPrice } from '../utils/formatPrice';
import toast from 'react-hot-toast';
import axios from 'axios';

export default function ProductDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentProduct: product, loading } = useSelector((s) => s.products);
  const { user } = useSelector((s) => s.auth);
  const isWishlisted = useSelector(selectIsWishlisted(id));
  const [qty, setQty] = useState(1);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [tab, setTab] = useState('details');

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  const handleAddToCart = () => {
    if (!product || product.stock === 0) return;
    dispatch(addToCart({ product, quantity: qty }));
    dispatch(openCart());
    toast.success('Added to your bag');
  };

  const handleWishlist = () => {
    dispatch(toggleWishlist(product));
    toast(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist', { icon: isWishlisted ? '💔' : '💛' });
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!user) return toast.error('Please sign in to leave a review');
    setSubmitting(true);
    try {
      await axios.post(`/api/products/${id}/reviews`, { rating: reviewRating, comment: reviewComment }, {
        headers: { Authorization: `Bearer ${user.token}` },
      });
      toast.success('Review submitted!');
      setReviewComment('');
      setReviewRating(5);
      dispatch(fetchProductById(id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit review');
    }
    setSubmitting(false);
  };

  if (loading) return <div className="pt-40 min-h-screen"><LoadingSpinner size="lg" gold /></div>;
  if (!product) return null;

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="pt-28 pb-20 bg-luxury-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Breadcrumb crumbs={[
            { label: 'Shop', href: '/shop' },
            { label: product.category, href: `/shop/${product.category}` },
            { label: product.name },
          ]} />
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 xl:gap-20">
          {/* Gallery */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <ProductImageGallery images={product.images || []} />
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}>
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              {product.newArrival && <span className="badge-gold text-[9px]">New Arrival</span>}
              {product.bestSeller && <span className="bg-luxury-dark text-gold-400 px-2.5 py-1 text-[9px] font-sans font-semibold tracking-widest uppercase">Bestseller</span>}
              {product.stock === 0 && <span className="bg-red-100 text-red-600 px-2.5 py-1 text-[9px] font-sans font-semibold tracking-widest uppercase">Out of Stock</span>}
            </div>

            <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-600 mb-2">{product.category}</p>
            <h1 className="font-serif text-3xl md:text-4xl font-light text-luxury-dark mb-3">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <StarRating rating={product.rating} numReviews={product.numReviews} />
              {product.sku && <span className="font-sans text-xs text-luxury-gray/60">SKU: {product.sku}</span>}
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-4 mb-8">
              <span className="font-serif text-3xl text-luxury-dark">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className="font-sans text-base text-luxury-gray line-through">{formatPrice(product.originalPrice)}</span>
                  <span className="badge-gold text-[9px]">Save {discount}%</span>
                </>
              )}
            </div>

            <p className="font-sans text-sm text-luxury-gray leading-7 mb-8">{product.shortDescription || product.description?.slice(0, 150)}</p>

            {/* Product specs */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {[
                { label: 'Material', value: product.material },
                { label: 'Gemstone', value: product.gemstone },
                { label: 'Metal', value: product.metal },
                { label: 'Weight', value: product.weight ? `${product.weight}g` : null },
              ].filter((s) => s.value).map((spec) => (
                <div key={spec.label} className="border border-luxury-gray/10 p-3">
                  <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-luxury-gray mb-1">{spec.label}</p>
                  <p className="font-sans text-sm text-luxury-dark">{spec.value}</p>
                </div>
              ))}
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-6 mb-6">
              <div>
                <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2">Quantity</p>
                <div className="flex items-center border border-luxury-gray/20">
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="w-10 h-10 flex items-center justify-center hover:bg-luxury-cream text-xl font-light">−</button>
                  <span className="w-10 text-center font-sans text-sm">{qty}</span>
                  <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} disabled={qty >= product.stock} className="w-10 h-10 flex items-center justify-center hover:bg-luxury-cream text-xl font-light disabled:opacity-30">+</button>
                </div>
              </div>
              <p className="font-sans text-xs text-luxury-gray mt-4">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <Button onClick={handleAddToCart} disabled={product.stock === 0} fullWidth size="lg" className="flex-1">
                <ShoppingBag size={16} /> Add to Bag
              </Button>
              <button
                onClick={handleWishlist}
                className={`w-14 h-14 border flex items-center justify-center transition-all ${isWishlisted ? 'border-gold-500 bg-gold-50 text-gold-500' : 'border-luxury-gray/20 text-luxury-gray hover:border-gold-400 hover:text-gold-500'}`}
              >
                <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
              <button className="w-14 h-14 border border-luxury-gray/20 flex items-center justify-center text-luxury-gray hover:border-gold-400 hover:text-gold-500 transition-all">
                <Share2 size={18} />
              </button>
            </div>

            {/* Trust badges */}
            <div className="border-t border-luxury-gray/10 pt-6 space-y-3">
              {[
                { icon: Shield, text: 'Certified authentic with hallmark guarantee' },
                { icon: Truck, text: 'Free insured delivery on orders above ₹50,000' },
                { icon: RefreshCw, text: 'Lifetime cleaning, polishing & resizing' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <item.icon size={15} className="text-gold-500 flex-shrink-0" />
                  <span className="font-sans text-xs text-luxury-gray">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mt-20">
          <div className="flex border-b border-luxury-gray/10 gap-8 mb-10 overflow-x-auto">
            {['details', 'care', 'reviews'].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`pb-3 font-sans text-xs tracking-widest uppercase whitespace-nowrap transition-colors relative ${
                  tab === t ? 'text-luxury-dark' : 'text-luxury-gray hover:text-luxury-dark'
                }`}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
                {tab === t && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold-500" />}
              </button>
            ))}
          </div>

          {tab === 'details' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl">
              <p className="font-sans text-sm text-luxury-gray leading-8">{product.description}</p>
              {product.tags?.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 border border-luxury-gray/20 font-sans text-xs text-luxury-gray">{tag}</span>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {tab === 'care' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl">
              <p className="font-sans text-sm text-luxury-gray leading-8">{product.careInstructions || 'Store in a dry place, away from moisture and chemicals. Clean with a soft, lint-free cloth. For deep cleaning, bring to any LuxeAura boutique.'}</p>
            </motion.div>
          )}

          {tab === 'reviews' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Review summary */}
                <div className="text-center lg:text-left">
                  <div className="text-6xl font-serif text-luxury-dark">{product.rating?.toFixed(1)}</div>
                  <StarRating rating={product.rating} showCount={false} size={18} />
                  <p className="font-sans text-sm text-luxury-gray mt-2">{product.numReviews} reviews</p>
                </div>

                {/* Reviews list */}
                <div className="lg:col-span-2 space-y-6">
                  {product.reviews?.length === 0 && (
                    <p className="font-sans text-sm text-luxury-gray">No reviews yet. Be the first to share your experience.</p>
                  )}
                  {product.reviews?.map((review) => (
                    <div key={review._id} className="border-b border-luxury-gray/10 pb-6">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 bg-gold-gradient rounded-full flex items-center justify-center font-sans text-xs font-semibold text-luxury-dark">
                          {review.name?.[0]}
                        </div>
                        <div>
                          <p className="font-sans text-sm font-medium text-luxury-dark">{review.name}</p>
                          <StarRating rating={review.rating} showCount={false} size={12} />
                        </div>
                        <span className="ml-auto font-sans text-xs text-luxury-gray">{new Date(review.createdAt).toLocaleDateString()}</span>
                      </div>
                      <p className="font-sans text-sm text-luxury-gray leading-6">{review.comment}</p>
                    </div>
                  ))}

                  {/* Write review */}
                  {user && (
                    <form onSubmit={handleSubmitReview} className="mt-8 border border-luxury-gray/10 p-6">
                      <h3 className="font-serif text-lg text-luxury-dark mb-4">Write a Review</h3>
                      <div className="mb-4">
                        <p className="font-sans text-xs tracking-widest uppercase text-luxury-gray mb-2">Rating</p>
                        <div className="flex gap-2">
                          {[1,2,3,4,5].map((s) => (
                            <button key={s} type="button" onClick={() => setReviewRating(s)}>
                              <Star size={20} className={s <= reviewRating ? 'fill-gold-500 text-gold-500' : 'fill-transparent text-luxury-gray/40'} />
                            </button>
                          ))}
                        </div>
                      </div>
                      <textarea
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="Share your experience with this piece..."
                        rows={4}
                        required
                        className="input-luxury w-full border border-luxury-gray/20 p-3 resize-none mb-4 font-sans text-sm"
                      />
                      <Button type="submit" loading={submitting} size="sm">Submit Review</Button>
                    </form>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
