import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';
import axios from 'axios';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import { formatPrice } from '../../utils/formatPrice';
import { getImageUrl, CATEGORIES } from '../../utils/helpers';
import toast from 'react-hot-toast';

const EMPTY = { name: '', description: '', shortDescription: '', price: '', originalPrice: '', category: 'Rings', material: '', gemstone: '', metal: '', stock: '', sku: '', featured: false, newArrival: false, bestSeller: false, images: [''] };

export default function AdminProducts() {
  const { user } = useSelector((s) => s.auth);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const headers = { Authorization: `Bearer ${user.token}` };

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get('/api/products?pageSize=50', { headers });
      setProducts(data.products || []);
    } catch { console.error('fetch error'); }
    setLoading(false);
  };

  useEffect(() => { fetchProducts(); }, []);

  const openAdd = () => { setEditing(null); setForm(EMPTY); setModal(true); };
  const openEdit = (p) => { setEditing(p); setForm({ ...p, images: p.images || [''], price: String(p.price), stock: String(p.stock) }); setModal(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price), originalPrice: Number(form.originalPrice) || undefined, stock: Number(form.stock), images: form.images.filter(Boolean) };
      if (editing) await axios.put(`/api/products/${editing._id}`, payload, { headers });
      else await axios.post('/api/products', payload, { headers });
      toast.success(editing ? 'Product updated' : 'Product created');
      setModal(false);
      fetchProducts();
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
    setSaving(false);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await axios.delete(`/api/products/${id}`, { headers });
      toast.success('Product removed');
      fetchProducts();
    } catch { toast.error('Delete failed'); }
  };

  const filtered = products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <div className="pt-40"><LoadingSpinner size="lg" gold /></div>;

  return (
    <div className="pt-32 pb-20 min-h-screen bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="section-subtitle mb-2">Admin</p>
            <h1 className="section-title">Manage Products</h1>
          </div>
          <Button onClick={openAdd} size="sm"><Plus size={14} /> Add Product</Button>
        </div>

        {/* Search */}
        <div className="relative mb-6 max-w-xs">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-luxury-gray" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 border border-luxury-gray/20 bg-luxury-white font-sans text-sm focus:outline-none focus:border-gold-500"
          />
        </div>

        {/* Table */}
        <div className="bg-luxury-white shadow-soft overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-luxury-gray/10">
                {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-4 text-left font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((product, i) => (
                <motion.tr
                  key={product._id}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                  className="border-b border-luxury-gray/5 hover:bg-luxury-cream transition-colors"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <img src={getImageUrl(product.images?.[0])} alt={product.name} className="w-10 h-12 object-cover" />
                      <span className="font-serif text-sm text-luxury-dark line-clamp-1 max-w-[200px]">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-sans text-sm text-luxury-gray">{product.category}</td>
                  <td className="px-5 py-4 font-serif text-sm text-luxury-dark">{formatPrice(product.price)}</td>
                  <td className="px-5 py-4">
                    <span className={`font-sans text-xs px-2 py-1 ${product.stock > 0 ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex gap-1 flex-wrap">
                      {product.featured && <span className="badge-gold text-[8px] py-0.5">Featured</span>}
                      {product.bestSeller && <span className="bg-luxury-dark text-gold-400 px-1.5 py-0.5 text-[8px] font-sans uppercase">Best</span>}
                      {product.newArrival && <span className="bg-blue-50 text-blue-600 px-1.5 py-0.5 text-[8px] font-sans uppercase">New</span>}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => openEdit(product)} className="text-luxury-gray hover:text-gold-500 transition-colors">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => handleDelete(product._id)} className="text-luxury-gray hover:text-red-500 transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={modal} onClose={() => setModal(false)} title={editing ? 'Edit Product' : 'Add Product'} size="xl">
        <form onSubmit={handleSave} className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-1 block">Product Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full border border-luxury-gray/20 px-3 py-2 text-sm focus:outline-none focus:border-gold-500" />
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-widest uppercase text-luxury-gray mb-1 block">Price (₹)</label>
              <input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required className="w-full border border-luxury-gray/20 px-3 py-2 text-sm focus:outline-none focus:border-gold-500" />
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-widest uppercase text-luxury-gray mb-1 block">Original Price (₹)</label>
              <input type="number" value={form.originalPrice} onChange={(e) => setForm({ ...form, originalPrice: e.target.value })} className="w-full border border-luxury-gray/20 px-3 py-2 text-sm focus:outline-none focus:border-gold-500" />
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-widest uppercase text-luxury-gray mb-1 block">Category</label>
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full border border-luxury-gray/20 px-3 py-2 text-sm focus:outline-none focus:border-gold-500 bg-white">
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-widest uppercase text-luxury-gray mb-1 block">Stock</label>
              <input type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required className="w-full border border-luxury-gray/20 px-3 py-2 text-sm focus:outline-none focus:border-gold-500" />
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-widest uppercase text-luxury-gray mb-1 block">Material</label>
              <input type="text" value={form.material} onChange={(e) => setForm({ ...form, material: e.target.value })} className="w-full border border-luxury-gray/20 px-3 py-2 text-sm focus:outline-none focus:border-gold-500" />
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-widest uppercase text-luxury-gray mb-1 block">Gemstone</label>
              <input type="text" value={form.gemstone} onChange={(e) => setForm({ ...form, gemstone: e.target.value })} className="w-full border border-luxury-gray/20 px-3 py-2 text-sm focus:outline-none focus:border-gold-500" />
            </div>
            <div className="col-span-2">
              <label className="font-sans text-[10px] tracking-widest uppercase text-luxury-gray mb-1 block">Image URL</label>
              <input type="text" value={form.images[0]} onChange={(e) => setForm({ ...form, images: [e.target.value] })} className="w-full border border-luxury-gray/20 px-3 py-2 text-sm focus:outline-none focus:border-gold-500" placeholder="https://..." />
            </div>
            <div className="col-span-2">
              <label className="font-sans text-[10px] tracking-widest uppercase text-luxury-gray mb-1 block">Description</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} required className="w-full border border-luxury-gray/20 px-3 py-2 text-sm focus:outline-none focus:border-gold-500 resize-none" />
            </div>
            <div className="col-span-2 flex gap-6">
              {['featured', 'newArrival', 'bestSeller'].map((key) => (
                <label key={key} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.checked })} />
                  <span className="font-sans text-xs capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={saving}>{editing ? 'Update' : 'Create'} Product</Button>
            <button type="button" onClick={() => setModal(false)} className="btn-outline-gold px-6 py-2.5 text-xs tracking-widest uppercase">Cancel</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
