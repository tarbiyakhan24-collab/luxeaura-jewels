import { motion } from 'framer-motion';
import { Shield, Award, Truck, RefreshCw } from 'lucide-react';

const features = [
  { icon: Shield, title: 'Certified Authenticity', desc: 'Every piece comes with a certificate of authenticity and a hallmark guarantee.' },
  { icon: Award, title: 'Master Craftsmanship', desc: 'Handcrafted by artisans with over 50 years of combined jewellery expertise.' },
  { icon: Truck, title: 'Complimentary Delivery', desc: 'Free insured shipping on all orders above ₹50,000 across India.' },
  { icon: RefreshCw, title: 'Lifetime Service', desc: 'Complimentary cleaning, polishing, and resizing for all LuxeAura pieces.' },
];

export default function BrandFeatures() {
  return (
    <section className="bg-luxury-dark py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 divide-y sm:divide-y-0 sm:divide-x divide-luxury-light/10">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center px-8 py-10"
            >
              <div className="w-12 h-12 border border-gold-500/30 flex items-center justify-center mb-5">
                <f.icon size={22} className="text-gold-400" />
              </div>
              <h3 className="font-serif text-base text-luxury-white mb-2">{f.title}</h3>
              <p className="font-sans text-xs text-luxury-light/50 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
