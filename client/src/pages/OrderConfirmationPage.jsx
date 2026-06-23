import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { CheckCircle, Package, MapPin, CreditCard, ArrowRight } from 'lucide-react';
import axios from 'axios';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { formatPrice } from '../utils/formatPrice';
import { getImageUrl } from '../utils/helpers';

export default function OrderConfirmationPage() {
  const { id } = useParams();
  const { user } = useSelector((s) => s.auth);
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await axios.get(`/api/orders/${id}`, {
          headers: { Authorization: `Bearer ${user.token}` },
        });
        setOrder(data);
      } catch (err) { console.error(err); }
      setLoading(false);
    };
    fetchOrder();
  }, [id, user]);

  if (loading) return <div className="pt-40 min-h-screen"><LoadingSpinner size="lg" gold /></div>;
  if (!order) return null;

  return (
    <div className="pt-32 pb-20 min-h-screen bg-luxury-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-500" />
          </div>
          <p className="section-subtitle mb-2">Order Confirmed</p>
          <h1 className="section-title mb-3">Thank You!</h1>
          <p className="font-sans text-sm text-luxury-gray">Order <strong>#{order.orderNumber}</strong> has been placed successfully.</p>
          <p className="font-sans text-xs text-luxury-gray mt-1">A confirmation email will be sent to {user?.email}</p>
        </motion.div>

        {/* Order summary */}
        <div className="space-y-6">
          {/* Items */}
          <div className="border border-luxury-gray/10 p-6">
            <div className="flex items-center gap-2 mb-5">
              <Package size={16} className="text-gold-500" />
              <h2 className="font-sans text-xs tracking-widest uppercase text-luxury-dark">Items Ordered</h2>
            </div>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div key={item._id} className="flex gap-4 items-center">
                  <img src={item.image?.startsWith('http') ? item.image : getImageUrl(item.image)} alt={item.name} className="w-16 h-18 object-cover" />
                  <div className="flex-1">
                    <p className="font-serif text-sm text-luxury-dark">{item.name}</p>
                    <p className="font-sans text-xs text-luxury-gray">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-serif text-sm text-luxury-dark">{formatPrice(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping & Payment */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-luxury-gray/10 p-5">
              <div className="flex items-center gap-2 mb-3">
                <MapPin size={14} className="text-gold-500" />
                <h3 className="font-sans text-xs tracking-widest uppercase text-luxury-dark">Shipping To</h3>
              </div>
              <p className="font-sans text-sm text-luxury-dark">{order.shippingAddress.fullName}</p>
              <p className="font-sans text-sm text-luxury-gray">{order.shippingAddress.street}</p>
              <p className="font-sans text-sm text-luxury-gray">{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
            </div>
            <div className="border border-luxury-gray/10 p-5">
              <div className="flex items-center gap-2 mb-3">
                <CreditCard size={14} className="text-gold-500" />
                <h3 className="font-sans text-xs tracking-widest uppercase text-luxury-dark">Payment</h3>
              </div>
              <p className="font-sans text-sm text-luxury-dark">{order.paymentMethod}</p>
              <div className="mt-2 space-y-1">
                <div className="flex justify-between font-sans text-xs text-luxury-gray">
                  <span>Subtotal</span><span>{formatPrice(order.itemsPrice)}</span>
                </div>
                <div className="flex justify-between font-sans text-xs text-luxury-gray">
                  <span>Shipping</span><span>{order.shippingPrice === 0 ? 'FREE' : formatPrice(order.shippingPrice)}</span>
                </div>
                <div className="flex justify-between font-sans text-xs text-luxury-gray">
                  <span>GST</span><span>{formatPrice(order.taxPrice)}</span>
                </div>
                <div className="flex justify-between font-serif text-base text-luxury-dark border-t border-luxury-gray/10 pt-2 mt-2">
                  <span>Total</span><span>{formatPrice(order.totalPrice)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-4 justify-center mt-10">
          <Link to="/orders" className="btn-outline-gold px-8 py-3 text-xs tracking-widest uppercase">View All Orders</Link>
          <Link to="/shop" className="btn-gold px-8 py-3 text-xs tracking-widest uppercase flex items-center gap-2">
            Continue Shopping <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  );
}
