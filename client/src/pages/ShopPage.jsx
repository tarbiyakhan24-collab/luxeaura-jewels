import { useEffect, useState, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Grid3X3, List } from 'lucide-react';
import { fetchProducts } from '../store/slices/productSlice';
import ProductGrid from '../components/products/ProductGrid';
import ProductFilter from '../components/products/ProductFilter';
import Breadcrumb from '../components/common/Breadcrumb';
import { SORT_OPTIONS } from '../utils/helpers';

export default function ShopPage() {
  const dispatch = useDispatch();
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const { list, loading, total, pages } = useSelector((s) => s.products);
  const [sortOpen, setSortOpen] = useState(false);
  const [filters, setFilters] = useState({
    category: category || '',
    keyword: searchParams.get('keyword') || '',
    featured: searchParams.get('featured') ? 'true' : '',
    newArrival: searchParams.get('newarrival') ? 'true' : '',
    bestSeller: searchParams.get('bestseller') ? 'true' : '',
    sort: '-createdAt',
    page: 1,
    pageSize: 12,
  });

  useEffect(() => {
    setFilters((f) => ({ ...f, category: category || '', page: 1 }));
  }, [category]);

  useEffect(() => {
    const params = {};
    Object.entries(filters).forEach(([k, v]) => { if (v) params[k] = v; });
    dispatch(fetchProducts(params));
  }, [dispatch, filters]);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters((f) => ({ ...f, ...newFilters }));
  }, []);

  const currentSort = SORT_OPTIONS.find((o) => o.value === filters.sort) || SORT_OPTIONS[0];

  const title = category || searchParams.get('keyword')
    ? `${category || '"' + searchParams.get('keyword') + '"'}`
    : 'All Collections';

  return (
    <div className="pt-32 pb-20 min-h-screen bg-luxury-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Breadcrumb crumbs={[{ label: title }]} />
        </div>

        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <p className="section-subtitle mb-2">Our Collection</p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h1 className="section-title">{title}</h1>
            <div className="flex items-center gap-4">
              <p className="font-sans text-sm text-luxury-gray hidden sm:block">{total} pieces</p>
              {/* Sort dropdown */}
              <div className="relative">
                <button
                  onClick={() => setSortOpen(!sortOpen)}
                  className="flex items-center gap-2 border border-luxury-gray/20 px-4 py-2.5 font-sans text-xs text-luxury-dark hover:border-gold-400 transition-colors"
                >
                  {currentSort.label} <ChevronDown size={12} className={`transition-transform ${sortOpen ? 'rotate-180' : ''}`} />
                </button>
                {sortOpen && (
                  <div className="absolute right-0 top-full mt-1 w-52 bg-luxury-white border border-luxury-gray/10 shadow-soft z-20">
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        onClick={() => { handleFilterChange({ sort: opt.value }); setSortOpen(false); }}
                        className={`w-full text-left px-4 py-3 font-sans text-xs hover:bg-luxury-cream transition-colors ${filters.sort === opt.value ? 'text-gold-600 font-medium' : 'text-luxury-dark'}`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main content */}
        <div className="flex gap-10">
          {/* Filter sidebar */}
          <ProductFilter filters={filters} onFilterChange={handleFilterChange} total={total} />

          {/* Products */}
          <div className="flex-1 min-w-0">
            <ProductGrid products={list} loading={loading} />

            {/* Pagination */}
            {pages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-14">
                {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    onClick={() => handleFilterChange({ page: p })}
                    className={`w-10 h-10 font-sans text-sm transition-all ${
                      filters.page === p
                        ? 'bg-luxury-dark text-gold-400 border border-luxury-dark'
                        : 'border border-luxury-gray/30 text-luxury-dark hover:border-gold-400 hover:text-gold-500'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
