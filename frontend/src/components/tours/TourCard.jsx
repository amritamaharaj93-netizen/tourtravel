import { Link } from 'react-router-dom';
import { Clock, MapPin, ShieldCheck, Users } from 'lucide-react';
import RatingStars from '../common/RatingStars';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80';

export default function TourCard({ tour }) {
  const effectivePrice = Number(tour.discount_price || tour.price_per_person);
  const originalPrice = Number(tour.price_per_person);
  const savingsPct =
    tour.discount_price && originalPrice > effectivePrice
      ? Math.round(((originalPrice - effectivePrice) / originalPrice) * 100)
      : 0;

  return (
    <div className="wanderly-card h-100 d-flex flex-column">
      <div className="wanderly-card-img-wrap" style={{ height: '235px' }}>
        <img
          src={tour.image_url || FALLBACK_IMAGE}
          alt={tour.title}
          onError={(e) => {
            if (e.currentTarget.src !== FALLBACK_IMAGE) {
              e.currentTarget.src = FALLBACK_IMAGE;
            }
          }}
          className="w-100 h-100 object-fit-cover"
          loading="lazy"
        />
        <span
          className="position-absolute top-0 start-0 m-3 px-3 py-1 rounded-pill text-white small fw-medium"
          style={{ backgroundColor: '#0E8A83' }}
        >
          {tour.category}
        </span>
        {savingsPct > 0 && (
          <span
            className="position-absolute top-0 end-0 m-3 px-3 py-1 rounded-pill text-white small fw-semibold"
            style={{ backgroundColor: '#F28C6B' }}
          >
            Save {savingsPct}%
          </span>
        )}
      </div>

      <div className="p-4 d-flex flex-column flex-grow-1">
        <div className="d-flex align-items-center justify-content-between gap-2 mb-2">
          <span className="small text-muted d-inline-flex align-items-center gap-1">
            <MapPin size={14} style={{ color: '#0E8A83' }} />
            {tour.destination_name}
          </span>
          <RatingStars rating={tour.rating_avg} size={14} />
        </div>

        <h3 className="h5 fw-bold mb-2 lh-snug">{tour.title}</h3>
        <p className="small text-muted mb-3 flex-grow-1">{tour.short_description}</p>

        <div
          className="d-flex align-items-center justify-content-between py-2 px-3 rounded-3 mb-3 small"
          style={{ backgroundColor: '#F5F7F8', color: '#243B53' }}
        >
          <span className="d-inline-flex align-items-center gap-1">
            <Clock size={14} style={{ color: '#0E8A83' }} />
            {tour.duration_label}
          </span>
          <span className="d-inline-flex align-items-center gap-1">
            <Users size={14} style={{ color: '#0E8A83' }} />
            Max {tour.max_group_size}
          </span>
          {tour.difficulty && (
            <span className="d-none d-sm-inline-flex align-items-center gap-1">
              <ShieldCheck size={14} style={{ color: '#0E8A83' }} />
              {tour.difficulty}
            </span>
          )}
        </div>

        <div className="d-flex align-items-end justify-content-between gap-2 pt-3 border-top flex-wrap">
          <div className="flex-shrink-0">
            <span className="d-block text-muted" style={{ fontSize: '0.7rem', lineHeight: 1.2 }}>
              Starting from
            </span>
            <div className="d-flex align-items-baseline gap-1 mt-1">
              <span className="fw-bold" style={{ color: '#102A43', fontSize: '1.12rem', lineHeight: 1 }}>
                ₹{effectivePrice.toLocaleString('en-IN')}
              </span>
              {tour.discount_price && (
                <span
                  className="text-muted text-decoration-line-through"
                  style={{ fontSize: '0.75rem', lineHeight: 1 }}
                >
                  ₹{originalPrice.toLocaleString('en-IN')}
                </span>
              )}
            </div>
          </div>

          <div className="d-flex align-items-center gap-2 flex-nowrap">
            <Link
              to={`/tours/${tour.slug}`}
              className="btn btn-sm rounded-pill fw-semibold border text-nowrap d-inline-flex align-items-center justify-content-center"
              style={{
                color: '#102A43',
                borderColor: 'rgba(16,42,67,0.2)',
                fontSize: '0.78rem',
                padding: '0.46rem 0.78rem',
                lineHeight: 1.2,
              }}
            >
              View Details
            </Link>
            <Link
              to={`/book/${tour.slug}`}
              className="btn btn-wanderly-accent btn-sm text-nowrap d-inline-flex align-items-center justify-content-center"
              style={{
                fontSize: '0.78rem',
                padding: '0.46rem 0.82rem',
                lineHeight: 1.2,
              }}
            >
              Book Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
