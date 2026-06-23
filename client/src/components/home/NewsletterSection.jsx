import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import toast from 'react-hot-toast';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    toast.success('Welcome to LuxeAura! You\'re now subscribed.');
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <section className="py-24 bg-luxury-cream relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-gold-500 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-gold-500 rounded-full" />
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        >
          <p className="section-subtitle mb-3">Stay Connected</p>
          <h2 className="section-title mb-4">Join the LuxeAura Circle</h2>
          <p className="font-sans text-sm text-luxury-gray leading-relaxed mb-10 max-w-lg mx-auto">
            Be the first to discover new collections, exclusive member offers, and invitations to private events. As a subscriber, enjoy 10% off your first order.
          </p>

          {subscribed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-3 py-4"
            >
              <div className="w-10 h-10 bg-gold-gradient rounded-full flex items-center justify-center">
                <Check size={18} className="text-luxury-dark" />
              </div>
              <div className="text-left">
                <p className="font-serif text-lg text-luxury-dark">You're on the list</p>
                <p className="font-sans text-sm text-luxury-gray">Check your inbox for your welcome gift</p>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-0 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 border border-luxury-gray/30 bg-white px-5 py-4 font-sans text-sm text-luxury-dark placeholder-luxury-gray/60 focus:outline-none focus:border-gold-500 transition-colors"
              />
              <button type="submit" className="btn-gold px-8 py-4 text-xs tracking-widest uppercase flex items-center gap-2 justify-center whitespace-nowrap">
                Subscribe <ArrowRight size={14} />
              </button>
            </form>
          )}

          <p className="mt-4 font-sans text-xs text-luxury-gray/60">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
