import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, SORT_OPTIONS } from '../../utils/helpers';

export default function ProductFilter({ filters, onFilterChange, total }) {
  const [priceRange, setPriceRange] = useState([0, 1000000]);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCategory = (cat) => {
    onFilterChange({ ...filters, category: filters.category === cat ? '' : cat, page: 1 });
  };

  const handleSort = (val) => {
    onFilterChange({ ...filters, sort: val });
  };

  const handlePrice = () => {
    onFilterChange({ ...filters, minPrice: priceRange[0], maxPrice: priceRange[1], page: 1 });
  };

  const clearAll = () => {
    setPriceRange([0, 1000000]);
    onFilterChange({ page: 1, sort: '-createdAt' });
  };

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Active filters */}
      {filters.category && (
        <div>
          <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-600 mb-3">Active Filters</p>
          <div className="flex flex-wrap gap-2">
            <span className="flex items-center gap-2 px-3 py-1.5 border border-gold-400/40 bg-gold-50 font-sans text-xs text-luxury-dark">
              {filters.category}
              <button onClick={() => handleCategory(filters.category)}><X size={11} /></button>
            </span>
          </div>
        </div>
      )}

      {/* Categories */}
      <div>
        <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-4">Category</p>
        <ul className="space-y-2">
          {CATEGORIES.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => handleCategory(cat)}
                className={`w-full text-left font-sans text-sm transition-colors py-1 flex justify-between items-center ${
                  filters.category === cat ? 'text-gold-600 font-medium' : 'text-luxury-dark hover:text-gold-500'
                }`}
              >
                {cat}
                {filters.category === cat && <div className="w-1.5 h-1.5 rounded-full bg-gold-500" />}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price */}
      <div>
        <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-4">Price Range</p>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <input
              type="number"
              placeholder="Min"
              value={priceRange[0] || ''}
              onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
              className="w-full border border-luxury-gray/30 px-3 py-2 font-sans text-xs text-luxury-dark focus:outline-none focus:border-gold-500"
            />
            <span className="text-luxury-gray text-xs">—</span>
            <input
              type="number"
              placeholder="Max"
              value={priceRange[1] === 1000000 ? '' : priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value) || 1000000])}
              className="w-full border border-luxury-gray/30 px-3 py-2 font-sans text-xs text-luxury-dark focus:outline-none focus:border-gold-500"
            />
          </div>
          <button onClick={handlePrice} className="w-full border border-luxury-dark py-2 font-sans text-xs tracking-widest uppercase text-luxury-dark hover:bg-luxury-dark hover:text-white transition-colors">
            Apply Price
          </button>
        </div>
      </div>

      {/* Special */}
      <div>
        <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-4">Highlights</p>
        {[
          { label: 'New Arrivals', key: 'newArrival' },
          { label: 'Best Sellers', key: 'bestSeller' },
          { label: 'Featured', key: 'featured' },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => onFilterChange({ ...filters, [item.key]: filters[item.key] ? '' : 'true', page: 1 })}
            className={`w-full text-left font-sans text-sm py-1.5 flex items-center gap-2 transition-colors ${
              filters[item.key] ? 'text-gold-600' : 'text-luxury-dark hover:text-gold-500'
            }`}
          >
            <div className={`w-3.5 h-3.5 border flex items-center justify-center ${filters[item.key] ? 'border-gold-500 bg-gold-500' : 'border-luxury-gray/40'}`}>
              {filters[item.key] && <div className="w-1.5 h-1.5 bg-luxury-dark" />}
            </div>
            {item.label}
          </button>
        ))}
      </div>

      {/* Clear */}
      <button onClick={clearAll} className="font-sans text-xs tracking-widest uppercase text-luxury-gray hover:text-red-500 transition-colors">
        Clear All Filters
      </button>
    </div>
  );

  return (
    <>
      {/* Desktop filter sidebar */}
      <div className="hidden lg:block w-64 flex-shrink-0">
        <FilterContent />
      </div>

      {/* Mobile filter trigger */}
      <div className="lg:hidden mb-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setMobileOpen(true)}
            className="flex items-center gap-2 btn-outline-gold px-5 py-2.5 text-xs"
          >
            <SlidersHorizontal size={14} /> Filter & Sort
          </button>
          <p className="font-sans text-xs text-luxury-gray">{total} pieces</p>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-luxury-black/50 z-50"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="fixed inset-y-0 left-0 w-80 bg-luxury-white z-50 overflow-y-auto"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-serif text-xl text-luxury-dark">Filter</h2>
                  <button onClick={() => setMobileOpen(false)}><X size={20} /></button>
                </div>
                <FilterContent />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
