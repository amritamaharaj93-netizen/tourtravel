import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, RefreshCw } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import TourCard from '../tours/TourCard';

const FILTER_CATEGORIES = [
  'All',
  'Honeymoon Packages',
  'Adventure Tours',
  'Beach Vacations',
  'Cultural Tours',
  'Luxury Travel',
  'Family Holidays',
];

function TourSkeletonCard() {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="wanderly-card h-100 p-0">
        <div
          className="w-100 placeholder-glow"
          style={{ height: 235, backgroundColor: '#E2E8F0' }}
        >
          <span className="placeholder w-100 h-100 d-block" />
        </div>
        <div className="p-4 placeholder-glow">
          <span className="placeholder col-5 rounded mb-2" />
          <span className="placeholder col-10 rounded mb-2" style={{ height: 22 }} />
          <span className="placeholder col-12 rounded mb-1" />
          <span className="placeholder col-8 rounded mb-4" />
          <div className="d-flex justify-content-between pt-3 border-top">
            <span className="placeholder col-4 rounded" style={{ height: 28 }} />
            <span className="placeholder col-5 rounded-pill" style={{ height: 34 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedToursSection({
  tours = [],
  loading = false,
  error = '',
  onRetry,
}) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleTours =
    selectedCategory === 'All'
      ? tours
      : tours.filter((t) => t.category === selectedCategory);

  return (
    <section className="section-padding" style={{ backgroundColor: '#EFF6F6' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Signature Itineraries"
          title="Featured Tour Packages"
          subtitle="Thoughtfully paced journeys with luxury stays, private transfers, and unforgettable local access."
        />

        {/* Interactive Category Pills when tours exist */}
        {!loading && !error && tours.length > 0 && (
          <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
            {FILTER_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className="btn btn-sm rounded-pill px-3 py-2 fw-medium"
                  style={{
                    backgroundColor: isActive ? '#102A43' : '#FFFFFF',
                    color: isActive ? '#FFFFFF' : '#243B53',
                    border: isActive ? '1px solid #102A43' : '1px solid rgba(16,42,67,0.1)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {cat === 'All' ? 'All Experiences' : cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Loading Skeletons */}
        {loading ? (
          <div className="row g-4">
            <TourSkeletonCard />
            <TourSkeletonCard />
            <TourSkeletonCard />
          </div>
        ) : error ? (
          /* Error State */
          <div
            className="rounded-4 p-4 p-md-5 text-center mx-auto border bg-white shadow-sm"
            style={{ maxWidth: 640 }}
          >
            <div
              className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3 text-white"
              style={{ width: 54, height: 54, backgroundColor: '#F28C6B' }}
            >
              <Compass size={26} />
            </div>
            <h4 className="fw-bold mb-2">Unable to Load Featured Tours</h4>
            <p className="small text-muted mb-3">{error}</p>
            <p className="small text-muted mb-4">
              Make sure your MySQL database is seeded (<code>npm run db:seed</code>) and the
              backend API server is running on port 5000.
            </p>
            <div className="d-flex flex-wrap justify-content-center gap-2">
              {onRetry && (
                <button
                  type="button"
                  onClick={onRetry}
                  className="btn btn-wanderly-primary btn-sm d-inline-flex align-items-center gap-2"
                >
                  <RefreshCw size={15} /> Try Again
                </button>
              )}
              <Link to="/tours" className="btn btn-wanderly-teal btn-sm">
                Go to Tours Page
              </Link>
            </div>
          </div>
        ) : visibleTours.length === 0 ? (
          /* Empty State */
          <div
            className="rounded-4 p-4 p-md-5 text-center mx-auto border bg-white shadow-sm"
            style={{ maxWidth: 600 }}
          >
            <h5 className="fw-bold mb-2">
              {selectedCategory === 'All'
                ? 'No Featured Tour Packages Found'
                : `No Featured Tours in "${selectedCategory}"`}
            </h5>
            <p className="small text-muted mb-4">
              {selectedCategory === 'All'
                ? 'Seed the database or mark tour packages as featured from the Admin Dashboard.'
                : 'Try another travel style or view our full catalog of curated packages.'}
            </p>
            {selectedCategory !== 'All' ? (
              <button
                type="button"
                onClick={() => setSelectedCategory('All')}
                className="btn btn-wanderly-primary btn-sm"
              >
                Show All Featured Tours
              </button>
            ) : (
              <Link to="/tours" className="btn btn-wanderly-teal btn-sm">
                Browse All Tours
              </Link>
            )}
          </div>
        ) : (
          /* Tour Cards Grid */
          <div className="row g-4">
            {visibleTours.map((tour) => (
              <div key={tour.id} className="col-md-6 col-lg-4">
                <TourCard tour={tour} />
              </div>
            ))}
          </div>
        )}

        <div className="text-center mt-5">
          <Link
            to="/tours"
            className="btn btn-wanderly-teal px-5 py-3 d-inline-flex align-items-center gap-2"
          >
            Explore All Tour Packages <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
