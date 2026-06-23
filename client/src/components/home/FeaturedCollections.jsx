import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fetchProducts } from '../../store/slices/productSlice';
import ProductCard from '../products/ProductCard';
import LoadingSpinner from '../common/LoadingSpinner';

export default function FeaturedCollections() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchProducts({ featured: true, pageSize: 4 }));
  }, [dispatch]);

  return (
    <section className="py-24 bg-luxury-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-14"
        >
          <div>
            <p className="section-subtitle mb-3">Curated for You</p>
            <h2 className="section-title">Featured Collection</h2>
          </div>
          <Link to="/shop?featured=true" className="mt-4 sm:mt-0 flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-luxury-dark hover:text-gold-500 transition-colors">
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
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
