import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { ShoppingBag, Users, Package, TrendingUp, DollarSign, ArrowRight } from 'lucide-react';
import axios from 'axios';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { formatPrice } from '../../utils/formatPrice';

export default function AdminDashboard() {
  const { user } = useSelector((s) => s.auth);
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const headers = { Authorization: `Bearer ${user.token}` };
    Promise.all([
      axios.get('/api/orders?pageSize=5', { headers }),
      axios.get('/api/users?pageSize=1', { headers }),
      axios.get('/api/products?pageSize=1', { headers }),
    ]).then(([ordersRes, usersRes, productsRes]) => {
      setRecentOrders(ordersRes.data.orders || []);
      setStats({
        orders: ordersRes.data.total,
        users: usersRes.data.total,
        products: productsRes.data.total,
        revenue: ordersRes.data.orders?.reduce((a, o) => a + o.totalPrice, 0) || 0,
      });
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [user]);

  const cards = [
    { title: 'Total Revenue', value: stats ? formatPrice(stats.revenue) : '—', icon: DollarSign, color: 'text-gold-500', bg: 'bg-gold-50' },
    { title: 'Total Orders', value: stats?.orders ?? '—', icon: ShoppingBag, color: 'text-blue-500', bg: 'bg-blue-50' },
    { title: 'Products', value: stats?.products ?? '—', icon: Package, color: 'text-purple-500', bg: 'bg-purple-50' },
    { title: 'Customers', value: stats?.users ?? '—', icon: Users, color: 'text-green-500', bg: 'bg-green-50' },
  ];

  if (loading) return <div className="pt-40"><LoadingSpinner size="lg" gold /></div>;

  return (
    <div className="pt-32 pb-20 min-h-screen bg-luxury-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="section-subtitle mb-2">Admin Panel</p>
          <h1 className="section-title">Dashboard</h1>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-luxury-white p-6 shadow-soft"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 ${card.bg} rounded-full flex items-center justify-center`}>
                  <card.icon size={18} className={card.color} />
                </div>
              </div>
              <div className="font-serif text-2xl text-luxury-dark mb-1">{card.value}</div>
              <div className="font-sans text-xs tracking-widest uppercase text-luxury-gray">{card.title}</div>
            </motion.div>
          ))}
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          {[
            { to: '/admin/products', label: 'Manage Products', icon: Package },
            { to: '/admin/orders', label: 'Manage Orders', icon: ShoppingBag },
            { to: '/admin/users', label: 'Manage Users', icon: Users },
          ].map((link) => (
            <Link key={link.to} to={link.to} className="flex items-center justify-between p-5 bg-luxury-white border border-luxury-gray/10 hover:border-gold-400 group transition-all">
              <div className="flex items-center gap-3">
                <link.icon size={18} className="text-gold-500" />
                <span className="font-sans text-sm tracking-widest uppercase text-luxury-dark">{link.label}</span>
              </div>
              <ArrowRight size={14} className="text-luxury-gray group-hover:text-gold-500 transition-colors" />
            </Link>
          ))}
        </div>

        {/* Recent orders */}
        <div className="bg-luxury-white shadow-soft">
          <div className="p-6 border-b border-luxury-gray/10">
            <h2 className="font-serif text-xl text-luxury-dark">Recent Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-luxury-gray/10">
                  {['Order', 'Customer', 'Date', 'Total', 'Status'].map((h) => (
                    <th key={h} className="px-6 py-4 text-left font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr key={order._id} className="border-b border-luxury-gray/5 hover:bg-luxury-cream transition-colors">
                    <td className="px-6 py-4 font-sans text-sm text-luxury-dark">#{order.orderNumber}</td>
                    <td className="px-6 py-4 font-sans text-sm text-luxury-dark">{order.user?.name}</td>
                    <td className="px-6 py-4 font-sans text-sm text-luxury-gray">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="px-6 py-4 font-serif text-sm text-luxury-dark">{formatPrice(order.totalPrice)}</td>
                    <td className="px-6 py-4">
                      <span className={`font-sans text-xs px-3 py-1 ${order.orderStatus === 'Delivered' ? 'bg-green-50 text-green-600' : order.orderStatus === 'Cancelled' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>
                        {order.orderStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
