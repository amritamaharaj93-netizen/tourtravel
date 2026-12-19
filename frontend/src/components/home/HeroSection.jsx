import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Search, Users } from 'lucide-react';

export default function HeroSection() {
  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState('2');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination.trim()) params.set('search', destination.trim());
    if (travelDate) params.set('date', travelDate);
    if (travelers) params.set('travelers', travelers);
    navigate(`/tours?${params.toString()}`);
  };

  return (
    <section
      className="position-relative d-flex align-items-center section-padding"
      style={{
        minHeight: '88vh',
        backgroundImage:
          'url("https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=85")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="position-absolute top-0 start-0 w-100 h-100 hero-overlay" />

      <div className="container position-relative py-5" style={{ zIndex: 2 }}>
        <div className="row justify-content-center text-center">
          <div className="col-lg-10 col-xl-9 animate-fade-up">
            <span
              className="eyebrow-badge mb-4"
              style={{ backgroundColor: 'rgba(242, 232, 213, 0.92)', color: '#102A43' }}
            >
              Wanderly • Luxury Curated Journeys
            </span>

            <h1
              className="display-3 fw-bold text-white mb-3 lh-sm"
              style={{ textShadow: '0 4px 24px rgba(0,0,0,0.28)' }}
            >
              Explore The World, One Journey At A Time.
            </h1>

            <p className="lead text-white opacity-90 mb-4 mx-auto" style={{ maxWidth: 660 }}>
              Discover unforgettable destinations and extraordinary experiences.
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-3 mb-5">
              <Link to="/destinations" className="btn btn-wanderly-teal px-4 py-3">
                Explore Destinations
              </Link>
              <Link
                to="/tours"
                className="btn btn-light rounded-pill px-4 py-3 fw-semibold"
                style={{ color: '#102A43' }}
              >
                Discover Tours
              </Link>
            </div>

            {/* Luxury Search Box */}
            <form
              onSubmit={handleSearch}
              className="bg-white rounded-4 shadow-lg p-3 p-md-4 text-start mx-auto"
              style={{ maxWidth: 940 }}
            >
              <div className="row g-3 align-items-end">
                <div className="col-md-4">
                  <label className="form-label small fw-semibold text-muted mb-1">
                    <MapPin size={14} className="me-1" style={{ color: '#0E8A83' }} />
                    Destination
                  </label>
                  <input
                    type="text"
                    className="form-control border-0 bg-light py-2 px-3 rounded-3"
                    placeholder="Where to? (e.g. Bali, Paris, Swiss)"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                  />
                </div>

                <div className="col-md-3">
                  <label className="form-label small fw-semibold text-muted mb-1">
                    <Calendar size={14} className="me-1" style={{ color: '#0E8A83' }} />
                    Travel Date
                  </label>
                  <input
                    type="date"
                    className="form-control border-0 bg-light py-2 px-3 rounded-3"
                    min={new Date().toISOString().split('T')[0]}
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                  />
                </div>

                <div className="col-md-3">
                  <label className="form-label small fw-semibold text-muted mb-1">
                    <Users size={14} className="me-1" style={{ color: '#0E8A83' }} />
                    Travelers
                  </label>
                  <select
                    className="form-select border-0 bg-light py-2 px-3 rounded-3"
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                  >
                    {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === 1 ? 'Traveler' : 'Travelers'}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-md-2 d-grid">
                  <button
                    type="submit"
                    className="btn btn-wanderly-accent py-2 rounded-3 d-flex align-items-center justify-content-center gap-2"
                    style={{ height: '42px' }}
                  >
                    <Search size={17} /> Search
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
