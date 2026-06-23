import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const categories = [
  { name: 'Rings', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80', count: '42 Pieces' },
  { name: 'Necklaces', image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80', count: '38 Pieces' },
  { name: 'Earrings', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80', count: '55 Pieces' },
  { name: 'Bracelets', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80', count: '29 Pieces' },
  { name: 'Pendants', image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=600&q=80', count: '31 Pieces' },
  { name: 'Sets', image: 'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=600&q=80', count: '18 Pieces' },
];

export default function CategorySection() {
  return (
    <section className="py-24 bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="section-subtitle mb-3">Explore</p>
          <h2 className="section-title">Shop by Category</h2>
          <div className="gold-divider mt-6" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link to={`/shop/${cat.name}`} className="group relative block overflow-hidden aspect-square">
                {/* Image */}
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/80 via-luxury-black/20 to-transparent transition-all duration-500 group-hover:from-luxury-black/90" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-400 mb-1">{cat.count}</p>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-white">{cat.name}</h3>
                    <ArrowRight size={18} className="text-gold-400 transform translate-x-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-gold-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-gold-400/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
