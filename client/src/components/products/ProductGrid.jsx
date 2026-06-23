import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import LoadingSpinner from '../common/LoadingSpinner';
import { PackageSearch } from 'lucide-react';

export default function ProductGrid({ products = [], loading = false }) {
  if (loading) {
    return (
      <div className="py-32 flex justify-center">
        <LoadingSpinner size="lg" gold />
      </div>
    );
  }

  if (!products.length) {
    return (
      <div className="py-24 text-center">
        <PackageSearch size={48} className="mx-auto text-luxury-gray/30 mb-4" />
        <p className="font-serif text-2xl text-luxury-dark mb-2">No pieces found</p>
        <p className="font-sans text-sm text-luxury-gray">Try adjusting your filters or search terms</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {products.map((product, i) => (
        <motion.div
          key={product._id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06, duration: 0.5 }}
        >
          <ProductCard product={product} />
        </motion.div>
      ))}
    </div>
  );
}
