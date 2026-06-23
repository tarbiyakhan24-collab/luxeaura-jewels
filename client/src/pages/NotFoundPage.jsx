import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-luxury-white flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="font-accent text-[140px] leading-none text-luxury-dark/10 select-none">404</div>
        <h1 className="font-serif text-4xl text-luxury-dark -mt-8 mb-4">Page Not Found</h1>
        <p className="font-sans text-sm text-luxury-gray mb-10 max-w-sm mx-auto">
          The page you're looking for doesn't exist or may have moved. Let's get you back to our collection.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link to="/" className="btn-gold px-10 py-4 text-xs tracking-widest uppercase inline-flex items-center gap-2">
            Go Home <ArrowRight size={14} />
          </Link>
          <Link to="/shop" className="btn-outline-gold px-10 py-4 text-xs tracking-widest uppercase inline-block">
            Shop Now
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
