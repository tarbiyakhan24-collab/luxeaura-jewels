import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Lock } from 'lucide-react';
import { selectCartItems, selectCartTotal, clearCart } from '../store/slices/cartSlice';
import { formatPrice } from '../utils/formatPrice';
import { getImageUrl } from '../utils/helpers';
import Button from '../components/common/Button';
import axios from 'axios';
import toast from 'react-hot-toast';

const PAYMENT_METHODS = ['Credit Card', 'Debit Card', 'UPI', 'Net Banking', 'COD'];
const TAX_RATE = 0.18;

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartTotal);
  const { user } = useSelector((s) => s.auth);
  const shipping = subtotal >= 50000 ? 0 : 999;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const [address, setAddress] = useState({
    fullName: user?.name || '', phone: '', street: '', city: '', state: '', country: 'India', zipCode: '',
  });

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = async () => {
    setLoading(true);
    try {
      const orderItems = items.map((item) => ({
        product: item._id,
        name: item.name,
        image: item.images?.[0] || '',
        price: item.price,
        quantity: item.quantity,
      }));

      const { data } = await axios.post('/api/orders', {
        items: orderItems,
        shippingAddress: address,
        paymentMethod,
        itemsPrice: subtotal,
        shippingPrice: shipping,
        taxPrice: tax,
        totalPrice: total,
      }, {
        headers: { Authorization: `Bearer ${user.token}` },
      });

      dispatch(clearCart());
      toast.success('Order placed successfully!');
      navigate(`/order-confirmation/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    }
    setLoading(false);
  };

  if (!items.length) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="pt-32 pb-20 min-h-screen bg-luxury-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <p className="section-subtitle mb-2">Checkout</p>
          <h1 className="section-title">Complete Your Order</h1>
        </div>

        {/* Steps indicator */}
        <div className="flex items-center justify-center gap-0 mb-12">
          {['Shipping', 'Payment', 'Confirm'].map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`flex items-center gap-2 px-4 py-2 font-sans text-xs tracking-widest uppercase transition-all ${step > i ? 'text-gold-600' : step === i + 1 ? 'text-luxury-dark' : 'text-luxury-gray/40'}`}>
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step > i ? 'bg-gold-gradient text-luxury-dark' : step === i + 1 ? 'bg-luxury-dark text-white' : 'border border-luxury-gray/20 text-luxury-gray/40'}`}>
                  {step > i ? '✓' : i + 1}
                </div>
                <span className="hidden sm:block">{s}</span>
              </div>
              {i < 2 && <div className={`w-12 sm:w-20 h-px ${step > i + 1 ? 'bg-gold-500' : 'bg-luxury-gray/20'}`} />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            {step === 1 && (
              <motion.form
                key="shipping"
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                onSubmit={handleAddressSubmit}
              >
                <h2 className="font-serif text-2xl text-luxury-dark mb-8">Shipping Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    { label: 'Full Name', key: 'fullName', type: 'text', placeholder: 'John Doe', full: true },
                    { label: 'Phone', key: 'phone', type: 'tel', placeholder: '+91 XXXXX XXXXX' },
                    { label: 'Street Address', key: 'street', type: 'text', placeholder: '123 Main Street', full: true },
                    { label: 'City', key: 'city', type: 'text', placeholder: 'Mumbai' },
                    { label: 'State', key: 'state', type: 'text', placeholder: 'Maharashtra' },
                    { label: 'PIN Code', key: 'zipCode', type: 'text', placeholder: '400001' },
                    { label: 'Country', key: 'country', type: 'text', placeholder: 'India' },
                  ].map((field) => (
                    <div key={field.key} className={field.full ? 'sm:col-span-2' : ''}>
                      <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 block">{field.label}</label>
                      <input
                        type={field.type}
                        value={address[field.key]}
                        onChange={(e) => setAddress({ ...address, [field.key]: e.target.value })}
                        placeholder={field.placeholder}
                        required
                        className="w-full border-b border-luxury-gray/30 py-3 font-sans text-sm text-luxury-dark placeholder-luxury-gray/50 focus:outline-none focus:border-gold-500 transition-colors bg-transparent"
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-8">
                  <Button type="submit" size="lg">Continue to Payment</Button>
                </div>
              </motion.form>
            )}

            {step === 2 && (
              <motion.div key="payment" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <h2 className="font-serif text-2xl text-luxury-dark mb-8">Payment Method</h2>
                <div className="space-y-3 mb-8">
                  {PAYMENT_METHODS.map((method) => (
                    <label key={method} className={`flex items-center gap-4 p-4 border cursor-pointer transition-all ${paymentMethod === method ? 'border-gold-500 bg-gold-50' : 'border-luxury-gray/20 hover:border-luxury-gray/40'}`}>
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${paymentMethod === method ? 'border-gold-500' : 'border-luxury-gray/40'}`}>
                        {paymentMethod === method && <div className="w-2 h-2 rounded-full bg-gold-500" />}
                      </div>
                      <input type="radio" value={method} checked={paymentMethod === method} onChange={() => setPaymentMethod(method)} className="sr-only" />
                      <span className="font-sans text-sm text-luxury-dark">{method}</span>
                    </label>
                  ))}
                </div>
                <div className="flex gap-4">
                  <button onClick={() => setStep(1)} className="btn-outline-gold px-8 py-3 text-xs tracking-widest uppercase">Back</button>
                  <Button onClick={() => setStep(3)} size="md">Review Order</Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="confirm" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
                <h2 className="font-serif text-2xl text-luxury-dark mb-8">Review & Confirm</h2>

                {/* Shipping address review */}
                <div className="border border-luxury-gray/10 p-5 mb-6">
                  <div className="flex justify-between mb-3">
                    <p className="font-sans text-xs tracking-widest uppercase text-luxury-gray">Shipping To</p>
                    <button onClick={() => setStep(1)} className="font-sans text-xs text-gold-600 hover:underline">Edit</button>
                  </div>
                  <p className="font-sans text-sm text-luxury-dark">{address.fullName} · {address.phone}</p>
                  <p className="font-sans text-sm text-luxury-gray mt-1">{address.street}, {address.city}, {address.state} {address.zipCode}</p>
                </div>

                {/* Payment review */}
                <div className="border border-luxury-gray/10 p-5 mb-8">
                  <div className="flex justify-between mb-3">
                    <p className="font-sans text-xs tracking-widest uppercase text-luxury-gray">Payment</p>
                    <button onClick={() => setStep(2)} className="font-sans text-xs text-gold-600 hover:underline">Edit</button>
                  </div>
                  <p className="font-sans text-sm text-luxury-dark">{paymentMethod}</p>
                </div>

                <div className="flex gap-4">
                  <button onClick={() => setStep(2)} className="btn-outline-gold px-8 py-3 text-xs tracking-widest uppercase">Back</button>
                  <Button onClick={handlePlaceOrder} loading={loading} size="md">
                    <Lock size={14} /> Place Order
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order summary */}
          <div>
            <div className="border border-luxury-gray/10 p-6 sticky top-32">
              <h3 className="font-serif text-lg text-luxury-dark mb-6">Order Summary</h3>
              <div className="space-y-3 mb-6">
                {items.map((item) => (
                  <div key={item._id} className="flex gap-3">
                    <img src={getImageUrl(item.images?.[0])} alt={item.name} className="w-14 h-16 object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-sm text-luxury-dark line-clamp-1">{item.name}</p>
                      <p className="font-sans text-xs text-luxury-gray">Qty: {item.quantity}</p>
                      <p className="font-sans text-sm font-medium text-luxury-dark">{formatPrice(item.price * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-luxury-gray/10 pt-4 space-y-2">
                <div className="flex justify-between font-sans text-sm text-luxury-gray">
                  <span>Subtotal</span><span className="text-luxury-dark">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between font-sans text-sm text-luxury-gray">
                  <span>Shipping</span><span className={shipping === 0 ? 'text-green-600' : 'text-luxury-dark'}>{shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
                </div>
                <div className="flex justify-between font-sans text-sm text-luxury-gray">
                  <span>GST (18%)</span><span className="text-luxury-dark">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between font-serif text-lg text-luxury-dark pt-2 border-t border-luxury-gray/10">
                  <span>Total</span><span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
