import { Star } from 'lucide-react';

export default function RatingStars({ rating = 5, size = 15, showValue = true }) {
  const num = Number(rating) || 0;
  return (
    <div className="d-inline-flex align-items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          fill={i <= Math.round(num) ? '#F59E0B' : 'transparent'}
          stroke={i <= Math.round(num) ? '#F59E0B' : '#CBD5E1'}
        />
      ))}
      {showValue && (
        <span className="ms-1 fw-semibold small" style={{ color: '#102A43' }}>
          {num.toFixed(1)}
        </span>
      )}
    </div>
  );
}
