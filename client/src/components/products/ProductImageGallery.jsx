import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ZoomIn, X } from 'lucide-react';
import { getImageUrl } from '../../utils/helpers';

export default function ProductImageGallery({ images = [] }) {
  const [selected, setSelected] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const prev = () => setSelected((s) => (s - 1 + images.length) % images.length);
  const next = () => setSelected((s) => (s + 1) % images.length);

  return (
    <>
      <div className="flex flex-col-reverse sm:flex-row gap-4">
        {/* Thumbnails */}
        <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto sm:h-[520px]">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setSelected(i)}
              className={`flex-shrink-0 w-16 h-20 overflow-hidden border-2 transition-all ${
                selected === i ? 'border-gold-500' : 'border-transparent hover:border-luxury-gray/30'
              }`}
            >
              <img src={getImageUrl(img)} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        {/* Main image */}
        <div className="relative flex-1 aspect-[4/5] bg-luxury-cream overflow-hidden group">
          <AnimatePresence mode="wait">
            <motion.img
              key={selected}
              src={getImageUrl(images[selected])}
              alt="Product"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>

          {/* Zoom button */}
          <button
            onClick={() => setLightbox(true)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-sm flex items-center justify-center text-luxury-dark hover:bg-white transition-colors opacity-0 group-hover:opacity-100"
          >
            <ZoomIn size={18} />
          </button>

          {/* Navigation arrows */}
          {images.length > 1 && (
            <>
              <button onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors opacity-0 group-hover:opacity-100">
                <ChevronLeft size={18} />
              </button>
              <button onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors opacity-0 group-hover:opacity-100">
                <ChevronRight size={18} />
              </button>
            </>
          )}

          {/* Slide counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {images.map((_, i) => (
              <div key={i} className={`h-0.5 transition-all ${i === selected ? 'w-6 bg-gold-500' : 'w-3 bg-luxury-gray/40'}`} />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-luxury-black/95 flex items-center justify-center p-4"
            onClick={() => setLightbox(false)}
          >
            <button className="absolute top-4 right-4 text-white hover:text-gold-400 transition-colors" onClick={() => setLightbox(false)}>
              <X size={28} />
            </button>
            <motion.img
              src={getImageUrl(images[selected])}
              alt="Product full"
              initial={{ scale: 0.9 }} animate={{ scale: 1 }}
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
