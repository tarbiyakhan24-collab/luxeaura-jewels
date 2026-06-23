import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import axios from 'axios';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { formatPrice } from '../../utils/formatPrice';
import toast from 'react-hot-toast';

const STATUSES = ['Pending', 'Processing', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled', 'Refunded'];

export default function AdminOrders() {
  const { user } = useSelector((s) => s.auth);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const headers = { Authorization: `Bearer ${user.token}` };

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('/api/orders', { headers });
      setOrders(data.orders || []);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`/api/orders/${id}/status`, { status }, { headers });
      toast.success('Order status updated');
      fetchOrders();
    } catch { toast.error('Failed to update status'); }
  };

  if (loading) return <div className="pt-40"><LoadingSpinner size="lg" gold /></div>;

  return (
    <div className="pt-32 pb-20 min-h-screen bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="section-subtitle mb-2">Admin</p>
          <h1 className="section-title">Manage Orders</h1>
        </div>
        <div className="bg-luxury-white shadow-soft overflow-x-auto">
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-luxury-gray/10">
                {['Order #', 'Customer', 'Date', 'Total', 'Payment', 'Status', 'Actions'].map((h) => (
                  <th key={h} className="px-5 py-4 text-left font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {orders.map((order, i) => (
                <motion.tr
                  key={order._id}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                  className="border-b border-luxury-gray/5 hover:bg-luxury-cream transition-colors"
                >
                  <td className="px-5 py-4 font-sans text-sm text-luxury-dark">#{order.orderNumber}</td>
                  <td className="px-5 py-4 font-sans text-sm text-luxury-dark">{order.user?.name}</td>
                  <td className="px-5 py-4 font-sans text-xs text-luxury-gray">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-5 py-4 font-serif text-sm text-luxury-dark">{formatPrice(order.totalPrice)}</td>
                  <td className="px-5 py-4">
                    <span className={`font-sans text-xs px-2 py-1 ${order.isPaid ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
                      {order.isPaid ? 'Paid' : 'Unpaid'}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <select
                      value={order.orderStatus}
                      onChange={(e) => updateStatus(order._id, e.target.value)}
                      className="border border-luxury-gray/20 px-2 py-1.5 font-sans text-xs text-luxury-dark focus:outline-none focus:border-gold-500 bg-white"
                    >
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                  <td className="px-5 py-4 font-sans text-xs text-luxury-gray">{order.items?.length} items</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
