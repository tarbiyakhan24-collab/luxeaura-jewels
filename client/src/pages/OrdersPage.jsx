import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Package, ChevronRight, ExternalLink } from 'lucide-react';
import axios from 'axios';
import Breadcrumb from '../components/common/Breadcrumb';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { formatPrice } from '../utils/formatPrice';

const STATUS_COLORS = {
  Pending: 'text-yellow-600 bg-yellow-50',
  Processing: 'text-blue-600 bg-blue-50',
  Shipped: 'text-purple-600 bg-purple-50',
  'Out for Delivery': 'text-orange-600 bg-orange-50',
  Delivered: 'text-green-600 bg-green-50',
  Cancelled: 'text-red-600 bg-red-50',
  Refunded: 'text-gray-600 bg-gray-50',
};

export default function OrdersPage() {
  const { user } = useSelector((s) => s.auth);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get('/api/orders/myorders', {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setOrders(data);
      } catch (err) {
        console.error(err);
      }
      setLoading(false);
    };
    fetchOrders();
  }, [user]);

  return (
    <div className="pt-32 pb-20 min-h-screen bg-luxury-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Breadcrumb crumbs={[{ label: 'My Orders' }]} />
        </div>
        <div className="mb-10">
          <p className="section-subtitle mb-2">Order History</p>
          <h1 className="section-title">My Orders</h1>
        </div>

        {loading ? (
          <div className="py-20"><LoadingSpinner size="lg" gold /></div>
        ) : orders.length === 0 ? (
          <div className="py-24 text-center">
            <Package size={56} className="mx-auto text-luxury-gray/20 mb-6" />
            <h2 className="font-serif text-3xl text-luxury-dark mb-3">No orders yet</h2>
            <p className="font-sans text-sm text-luxury-gray mb-8">Start shopping to see your order history here</p>
            <Link to="/shop" className="btn-gold px-10 py-4 text-xs tracking-widest uppercase inline-block">Shop Now</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                className="border border-luxury-gray/10 hover:border-gold-300 transition-colors"
              >
                <div className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                    <div>
                      <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray">Order</p>
                      <p className="font-serif text-base text-luxury-dark">#{order.orderNumber}</p>
                    </div>
                    <div className="text-left sm:text-center">
                      <p className="font-sans text-[10px] tracking-widest uppercase text-luxury-gray">Date</p>
                      <p className="font-sans text-sm text-luxury-dark">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                    </div>
                    <div className="text-left sm:text-center">
                      <p className="font-sans text-[10px] tracking-widest uppercase text-luxury-gray">Total</p>
                      <p className="font-serif text-base text-luxury-dark">{formatPrice(order.totalPrice)}</p>
                    </div>
                    <div>
                      <span className={`font-sans text-xs px-3 py-1 ${STATUS_COLORS[order.orderStatus] || 'text-luxury-gray bg-luxury-cream'}`}>
                        {order.orderStatus}
                      </span>
                    </div>
                    <Link to={`/order-confirmation/${order._id}`} className="flex items-center gap-2 font-sans text-xs tracking-widest uppercase text-luxury-dark hover:text-gold-500 transition-colors">
                      View <ExternalLink size={12} />
                    </Link>
                  </div>

                  {/* Items preview */}
                  <div className="flex gap-2 overflow-x-auto">
                    {order.items?.slice(0, 4).map((item) => (
                      <img key={item._id} src={item.image?.startsWith('http') ? item.image : `/uploads/${item.image}`} alt={item.name} className="w-14 h-16 object-cover flex-shrink-0" />
                    ))}
                    {order.items?.length > 4 && (
                      <div className="w-14 h-16 bg-luxury-cream flex items-center justify-center font-sans text-xs text-luxury-gray flex-shrink-0">
                        +{order.items.length - 4}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
