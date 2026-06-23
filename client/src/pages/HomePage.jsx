import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import BrandFeatures from '../components/home/BrandFeatures';
import CategorySection from '../components/home/CategorySection';
import FeaturedCollections from '../components/home/FeaturedCollections';
import TestimonialsSection from '../components/home/TestimonialsSection';
import NewsletterSection from '../components/home/NewsletterSection';
import ProductCard from '../components/products/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { fetchProducts } from '../store/slices/productSlice';

export default function HomePage() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchProducts({ bestSeller: true, pageSize: 4 }));
  }, [dispatch]);

  return (
    <div>
      {/* Hero */}
      <HeroSection />

      {/* Brand features strip */}
      <BrandFeatures />

      {/* Featured Collections */}
      <FeaturedCollections />

      {/* Best Sellers */}
      <section className="py-24 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14"
          >
            <div>
              <p className="section-subtitle mb-3">Most Loved</p>
              <h2 className="section-title">Best Sellers</h2>
            </div>
            <Link to="/shop?bestSeller=true" className="mt-4 sm:mt-0 flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-luxury-dark hover:text-gold-500 transition-colors">
              View All <ArrowRight size={14} />
            </Link>
          </motion.div>
          {loading ? (
            <div className="py-20"><LoadingSpinner size="lg" gold /></div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {list.slice(0, 4).map((product, i) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* New Arrivals Banner */}
      <section className="relative py-32 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=1800&q=80"
          alt="New Arrivals"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-luxury-black/60" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          >
            <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-gold-400 mb-4">Just Arrived</p>
            <h2 className="font-serif text-5xl md:text-7xl font-light text-white mb-6">New Arrivals</h2>
            <p className="font-sans text-sm text-white/70 max-w-lg mx-auto mb-10 tracking-wide">
              Discover the latest additions to our collection — freshly crafted pieces that embody the pinnacle of contemporary luxury.
            </p>
            <Link to="/shop?newArrival=true" className="btn-gold px-12 py-4 text-xs tracking-widest uppercase inline-flex items-center gap-2">
              Explore New Arrivals <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Category Section */}
      <CategorySection />

      {/* Testimonials */}
      <TestimonialsSection />

      {/* Newsletter */}
      <NewsletterSection />

      {/* Craftsmanship story section */}
      <section className="py-24 bg-luxury-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80"
                alt="Craftsmanship"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 w-36 h-36 bg-gold-gradient hidden lg:flex flex-col items-center justify-center text-center p-4">
                <span className="font-accent text-3xl font-bold text-luxury-dark">25+</span>
                <span className="font-sans text-[9px] tracking-[0.2em] uppercase text-luxury-dark/70 mt-1">Years of Excellence</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            >
              <p className="section-subtitle mb-4">Our Heritage</p>
              <h2 className="section-title mb-6">The Art of<br />Fine Jewellery</h2>
              <div className="gold-divider mb-8 ml-0" style={{ margin: '0 0 2rem 0' }} />
              <p className="font-sans text-sm text-luxury-gray leading-8 mb-6">
                For over two decades, LuxeAura Jewels has been synonymous with uncompromising quality and timeless beauty. Each piece is born from the hands of master craftsmen who bring generations of expertise to every cut, setting, and finish.
              </p>
              <p className="font-sans text-sm text-luxury-gray leading-8 mb-10">
                We source only the finest diamonds, gemstones, and precious metals from certified, ethical suppliers — ensuring that your LuxeAura piece is as responsible as it is radiant.
              </p>
              <Link to="/about" className="btn-dark px-10 py-4 text-xs tracking-widest uppercase inline-flex items-center gap-2">
                Discover Our Story <ArrowRight size={14} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
