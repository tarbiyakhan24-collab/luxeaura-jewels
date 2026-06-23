import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import Button from '../components/common/Button';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success('Your message has been sent. We\'ll respond within 24 hours.');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1500);
  };

  return (
    <div className="pt-28 pb-20 bg-luxury-white">
      {/* Header */}
      <div className="bg-luxury-cream py-20 text-center mb-16">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
          <p className="section-subtitle mb-3">Get in Touch</p>
          <h1 className="section-title">Contact Us</h1>
          <div className="gold-divider mt-6" />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact info */}
          <div className="space-y-8">
            {[
              { icon: MapPin, title: 'Visit Our Flagship', lines: ['14 Jewellers Row, Zaveri Bazaar', 'Mumbai, Maharashtra 400002'] },
              { icon: Phone, title: 'Call Us', lines: ['+91 22 1234 5678', '+91 98765 43210'] },
              { icon: Mail, title: 'Email', lines: ['hello@luxeaurajewels.com', 'support@luxeaurajewels.com'] },
              { icon: Clock, title: 'Store Hours', lines: ['Mon – Sat: 10:00 AM – 8:00 PM', 'Sunday: 11:00 AM – 6:00 PM'] },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="w-10 h-10 border border-gold-400/40 flex items-center justify-center flex-shrink-0">
                  <item.icon size={16} className="text-gold-500" />
                </div>
                <div>
                  <p className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-600 mb-1">{item.title}</p>
                  {item.lines.map((line) => <p key={line} className="font-sans text-sm text-luxury-dark">{line}</p>)}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 block">Your Name</label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="input-luxury" placeholder="Full name" />
              </div>
              <div>
                <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 block">Email Address</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="input-luxury" placeholder="your@email.com" />
              </div>
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 block">Subject</label>
              <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required className="input-luxury" placeholder="How can we help?" />
            </div>
            <div>
              <label className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-gray mb-2 block">Message</label>
              <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={5} className="w-full border-b border-luxury-gray/30 py-3 font-sans text-sm text-luxury-dark placeholder-luxury-gray/60 focus:outline-none focus:border-gold-500 transition-colors bg-transparent resize-none" placeholder="Tell us how we can assist you..." />
            </div>
            <Button type="submit" loading={loading} size="lg">
              <Send size={14} /> Send Message
            </Button>
          </motion.form>
        </div>
      </div>
    </div>
  );
}
