import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Gem, Users, Globe, ArrowRight } from 'lucide-react';

const stats = [
  { value: '25+', label: 'Years of Heritage' },
  { value: '50K+', label: 'Happy Patrons' },
  { value: '5000+', label: 'Unique Designs' },
  { value: '12', label: 'Boutique Locations' },
];

const values = [
  { icon: Award, title: 'Uncompromising Quality', desc: 'Every piece undergoes rigorous quality inspection ensuring only the finest jewellery reaches you.' },
  { icon: Gem, title: 'Ethical Sourcing', desc: 'We partner exclusively with conflict-free diamond suppliers and certified gemstone traders.' },
  { icon: Users, title: 'Master Artisans', desc: 'Our craftsmen bring generations of expertise, combining traditional techniques with modern innovation.' },
  { icon: Globe, title: 'Sustainable Luxury', desc: 'Committed to responsible practices — from sourcing to packaging — for a better tomorrow.' },
];

export default function AboutPage() {
  return (
    <div className="bg-luxury-white">
      {/* Hero */}
      <div className="relative h-[70vh] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1800&q=90" alt="About LuxeAura" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-luxury-black/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}>
            <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-gold-400 mb-4">Est. 1999</p>
            <h1 className="font-serif text-6xl md:text-8xl font-light text-white mb-4">Our Story</h1>
            <div className="gold-divider mx-auto" />
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-luxury-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 divide-x divide-luxury-light/10">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center px-6 py-8"
              >
                <div className="font-serif text-4xl text-gold-400 font-light">{stat.value}</div>
                <div className="font-sans text-[10px] tracking-[0.3em] uppercase text-luxury-light/50 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="section-subtitle mb-4">Our Heritage</p>
              <h2 className="section-title mb-6">Crafting Legacies Since 1999</h2>
              <div className="gold-divider mb-8 ml-0" style={{ margin: '0 0 2rem 0' }} />
              <p className="font-sans text-sm text-luxury-gray leading-8 mb-5">
                LuxeAura Jewels was born from a singular vision — to create jewellery that transcends time. Founded by master goldsmith Arjun Mehta in the heart of Mumbai's jewellery district, our atelier began as a single workshop where extraordinary craftsmanship was the only currency.
              </p>
              <p className="font-sans text-sm text-luxury-gray leading-8 mb-5">
                Over two and a half decades, we have grown into one of India's most beloved luxury jewellery houses, adorning royalty, celebrities, and discerning patrons who appreciate the difference between jewellery that is merely worn and jewellery that is truly lived.
              </p>
              <p className="font-sans text-sm text-luxury-gray leading-8">
                Today, with twelve boutiques across India and an ever-growing online presence, LuxeAura continues to set the benchmark for Indian luxury jewellery — combining ancient artisanal traditions with contemporary design sensibilities.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=800&q=80" alt="Craftsmanship" className="w-full aspect-square object-cover" />
                <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-luxury-dark hidden lg:flex flex-col items-center justify-center text-center p-4">
                  <div className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-400 mb-2">Our Promise</div>
                  <div className="font-serif text-sm text-white italic">"Perfection in every piece"</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-luxury-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="section-subtitle mb-3">What We Stand For</p>
            <h2 className="section-title">Our Values</h2>
            <div className="gold-divider mt-6" />
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 border border-gold-500/40 flex items-center justify-center mx-auto mb-5">
                  <v.icon size={22} className="text-gold-500" />
                </div>
                <h3 className="font-serif text-lg text-luxury-dark mb-3">{v.title}</h3>
                <p className="font-sans text-sm text-luxury-gray leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-luxury-dark text-center">
        <div className="max-w-2xl mx-auto px-4">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <p className="font-serif text-3xl font-light text-luxury-white mb-4 italic">"Find the piece that tells your story"</p>
            <Link to="/shop" className="btn-gold px-12 py-4 text-xs tracking-widest uppercase inline-flex items-center gap-2 mt-6">
              Explore Collection <ArrowRight size={14} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
