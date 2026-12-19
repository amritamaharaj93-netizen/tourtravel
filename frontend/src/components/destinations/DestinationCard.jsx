import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';

export default function DestinationCard({ destination }) {
  return (
    <div className="wanderly-card h-100 d-flex flex-column">
      <div className="wanderly-card-img-wrap" style={{ height: '240px' }}>
        <img
          src={destination.image_url}
          alt={destination.name}
          className="w-100 h-100 object-fit-cover"
          loading="lazy"
        />
        <div
          className="position-absolute top-0 start-0 m-3 px-3 py-1 rounded-pill text-white small fw-medium"
          style={{ backgroundColor: 'rgba(16, 42, 67, 0.72)', backdropFilter: 'blur(6px)' }}
        >
          <MapPin size={13} className="me-1 d-inline" />
          {destination.country}
        </div>
        {destination.starting_price && (
          <div
            className="position-absolute bottom-0 end-0 m-3 px-3 py-1 rounded-pill small fw-semibold"
            style={{ backgroundColor: '#F2E8D5', color: '#102A43' }}
          >
            From ₹{Number(destination.starting_price).toLocaleString('en-IN')}
          </div>
        )}
      </div>

      <div className="p-4 d-flex flex-column flex-grow-1">
        <div className="d-flex align-items-center justify-content-between mb-1">
          <span className="small fw-semibold text-uppercase" style={{ color: '#0E8A83', letterSpacing: '0.06em' }}>
            {destination.region}
          </span>
          {destination.tours_count > 0 && (
            <span className="small text-muted">{destination.tours_count} Tour(s)</span>
          )}
        </div>
        <h3 className="h4 fw-bold mb-2">{destination.name}</h3>
        <p className="text-muted small mb-4 flex-grow-1">{destination.short_description}</p>

        <Link
          to={`/destinations/${destination.slug}`}
          className="btn btn-wanderly-primary btn-sm d-inline-flex align-items-center justify-content-center gap-2 align-self-start"
        >
          Explore <ArrowRight size={15} />
        </Link>
      </div>
    </div>
  );
}
