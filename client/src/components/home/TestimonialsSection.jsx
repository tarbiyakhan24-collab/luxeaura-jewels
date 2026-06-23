import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import StarRating from '../common/StarRating';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Mumbai',
    avatar: 'PS',
    rating: 5,
    text: 'The diamond solitaire ring I purchased for my engagement was absolutely breathtaking. The quality and craftsmanship is unmatched. Every time I look at it, I fall in love all over again. LuxeAura truly delivers luxury in every sense.',
    product: 'Eternal Diamond Solitaire Ring',
  },
  {
    id: 2,
    name: 'Ananya Reddy',
    location: 'Hyderabad',
    avatar: 'AR',
    rating: 5,
    text: 'I gifted the emerald pendant to my mother for her anniversary. She was moved to tears. The stone colour is vivid and the setting is exquisite. The packaging itself is an experience. This is what true luxury looks like.',
    product: 'Emerald Pendant Necklace',
  },
  {
    id: 3,
    name: 'Kavitha Menon',
    location: 'Bengaluru',
    avatar: 'KM',
    rating: 5,
    text: 'Exceptional service and even more exceptional jewellery. The diamond tennis bracelet I received is exactly as described — radiant and perfectly crafted. The complimentary velvet box was an elegant touch. Highly recommend LuxeAura.',
    product: 'Diamond Tennis Bracelet',
  },
  {
    id: 4,
    name: 'Deepika Nair',
    location: 'Chennai',
    avatar: 'DN',
    rating: 5,
    text: 'The rose gold infinity bracelet is a dream. Delicate yet substantial, it catches the light beautifully. I wear it every day and receive compliments constantly. LuxeAura has become my go-to for every celebration.',
    product: 'Rose Gold Infinity Bracelet',
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="py-24 bg-luxury-dark relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute top-0 left-0 w-64 h-64 border border-gold-500/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 border border-gold-500/5 rounded-full translate-x-1/2 translate-y-1/2" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-gold-400 mb-3">Testimonials</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-luxury-white">Voices of Our Patrons</h2>
          <div className="gold-divider mt-6" />
        </motion.div>

        {/* Testimonial */}
        <AnimatePresence mode="wait">
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <Quote size={36} className="text-gold-500/30 mx-auto mb-8" />
            <p className="font-serif text-xl md:text-2xl text-luxury-white/90 font-light leading-relaxed mb-10 italic">
              "{t.text}"
            </p>
            <StarRating rating={t.rating} showCount={false} size={16} />
            <div className="mt-6 flex flex-col items-center gap-2">
              <div className="w-12 h-12 bg-gold-gradient rounded-full flex items-center justify-center font-sans font-semibold text-sm text-luxury-dark">
                {t.avatar}
              </div>
              <div>
                <p className="font-sans text-sm font-semibold text-luxury-white">{t.name}</p>
                <p className="font-sans text-xs text-luxury-light/50">{t.location}</p>
              </div>
              <p className="font-sans text-xs text-gold-400 tracking-widest uppercase">{t.product}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-12">
          <button onClick={prev} className="w-10 h-10 border border-luxury-light/20 flex items-center justify-center text-luxury-light/50 hover:border-gold-400 hover:text-gold-400 transition-all">
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i} onClick={() => setCurrent(i)}
                className={`h-0.5 transition-all duration-300 ${i === current ? 'w-8 bg-gold-400' : 'w-4 bg-luxury-light/20'}`}
              />
            ))}
          </div>
          <button onClick={next} className="w-10 h-10 border border-luxury-light/20 flex items-center justify-center text-luxury-light/50 hover:border-gold-400 hover:text-gold-400 transition-all">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
