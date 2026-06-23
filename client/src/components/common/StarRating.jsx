import { Star } from 'lucide-react';

export default function StarRating({ rating = 0, numReviews, size = 14, showCount = true }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            className={star <= Math.round(rating) ? 'fill-gold-500 text-gold-500' : 'fill-transparent text-luxury-gray/40'}
          />
        ))}
      </div>
      {showCount && numReviews !== undefined && (
        <span className="font-sans text-xs text-luxury-gray">({numReviews})</span>
      )}
    </div>
  );
}
