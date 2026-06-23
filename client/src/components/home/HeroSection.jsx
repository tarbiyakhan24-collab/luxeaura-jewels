import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1800&q=90',
    tag: 'New Collection 2024',
    title: 'Eternal\nElegance',
    subtitle: 'Diamonds that whisper forever',
    cta: 'Explore Diamonds',
    link: '/shop/Rings',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=1800&q=90',
    tag: 'Signature Series',
    title: 'Crafted\nFor You',
    subtitle: 'Each piece a masterwork of artistry',
    cta: 'View Collection',
    link: '/shop/Necklaces',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1800&q=90',
    tag: 'Bridal Collection',
    title: 'Wear Your\nStory',
    subtitle: 'Jewellery as timeless as your love',
    cta: 'Bridal Collection',
    link: '/shop/Rings',
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [autoplay]);

  const slide = slides[current];

  const scrollDown = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Background images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute inset-0"
        >
          <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
          {/* Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-luxury-black/80 via-luxury-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8 }}
              className="max-w-xl"
            >
              {/* Tag */}
              <motion.div
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="w-8 h-px bg-gold-400" />
                <span className="font-sans text-xs tracking-[0.4em] uppercase text-gold-400">{slide.tag}</span>
              </motion.div>

              {/* Title */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                className="font-serif text-6xl sm:text-7xl lg:text-8xl font-light text-white leading-[0.95] mb-6 whitespace-pre-line"
              >
                {slide.title}
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                className="font-sans text-base text-white/70 tracking-wide mb-10"
              >
                {slide.subtitle}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                className="flex items-center gap-5"
              >
                <Link to={slide.link} className="btn-gold px-10 py-4 text-xs tracking-widest uppercase inline-flex items-center gap-2">
                  {slide.cta} <ArrowRight size={14} />
                </Link>
                <Link to="/shop" className="font-sans text-sm text-white/70 hover:text-gold-400 transition-colors tracking-widest uppercase flex items-center gap-2">
                  View All <ArrowRight size={14} />
                </Link>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrent(i); setAutoplay(false); }}
            className={`h-0.5 transition-all duration-500 ${i === current ? 'w-8 bg-gold-400' : 'w-4 bg-white/40'}`}
          />
        ))}
      </div>

      {/* Scroll down */}
      <motion.button
        onClick={scrollDown}
        animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-white/60 hover:text-gold-400 transition-colors flex flex-col items-center gap-2"
      >
        <span className="font-sans text-[10px] tracking-[0.3em] uppercase">Discover</span>
        <ChevronDown size={18} />
      </motion.button>

      {/* Side text */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-10 hidden lg:flex flex-col items-center gap-4">
        <div className="writing-vertical font-sans text-[10px] tracking-[0.4em] uppercase text-white/40">
          Luxury · Craftsmanship · Legacy
        </div>
        <div className="w-px h-24 bg-gradient-to-b from-white/30 to-transparent" />
      </div>

      {/* Slide counter */}
      <div className="absolute left-8 bottom-8 z-10 hidden sm:block">
        <span className="font-sans text-xs text-white/40">
          0{current + 1} <span className="text-white/20 mx-1">/</span> 0{slides.length}
        </span>
      </div>
    </section>
  );
}
