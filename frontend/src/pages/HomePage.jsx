import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import FeaturedToursSection from '../components/home/FeaturedToursSection';
import { HowItWorks, TravelExperiences, WhyChooseUs } from '../components/home/ValueSections';
import {
  NewsletterSection,
  TestimonialsSection,
  TravelBlogSection,
} from '../components/home/EngagementSections';
import DestinationCard from '../components/destinations/DestinationCard';
import Loader from '../components/common/Loader';
import { destinationService } from '../services/destinationService';
import { tourService } from '../services/tourService';
import { publicService } from '../services/publicService';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function HomePage() {
  useDocumentTitle('Discover the World. Create Memories.');

  const [destinations, setDestinations] = useState([]);
  const [destError, setDestError] = useState('');
  const [tours, setTours] = useState([]);
  const [tourError, setTourError] = useState('');
  const [reviews, setReviews] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadHomeData = useCallback(async () => {
    setLoading(true);
    setDestError('');
    setTourError('');

    const [destRes, tourRes, reviewRes, blogRes] = await Promise.allSettled([
      destinationService.getAll({ featured: 'true' }),
      tourService.getAll({ featured: 'true' }),
      publicService.getFeaturedReviews(3),
      publicService.getBlogs({ limit: 3 }),
    ]);

    if (destRes.status === 'fulfilled') {
      setDestinations(destRes.value.slice(0, 6));
    } else {
      setDestError(destRes.reason?.message || 'Unable to load destinations.');
    }

    if (tourRes.status === 'fulfilled') {
      setTours(tourRes.value.slice(0, 6));
    } else {
      setTourError(tourRes.reason?.message || 'Unable to load featured tours.');
    }

    if (reviewRes.status === 'fulfilled') {
      setReviews(reviewRes.value);
    }

    if (blogRes.status === 'fulfilled') {
      setBlogs(blogRes.value);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    loadHomeData();
  }, [loadHomeData]);

  return (
    <>
      <HeroSection />

      {/* Popular Destinations */}
      <section className="section-padding" style={{ backgroundColor: '#F5F7F8' }}>
        <div className="container">
          <div className="d-flex flex-column flex-md-row align-items-md-end justify-content-between mb-5 gap-3">
            <div>
              <span className="eyebrow-badge mb-3">Iconic Escapes</span>
              <h2 className="display-6 fw-bold mb-1">Popular Destinations</h2>
              <p className="text-muted mb-0">
                Handpicked sanctuaries across islands, alpine peaks, and timeless capitals.
              </p>
            </div>
            <Link
              to="/destinations"
              className="btn btn-wanderly-primary btn-sm align-self-start align-self-md-end"
            >
              View All Destinations
            </Link>
          </div>

          {loading ? (
            <Loader text="Loading iconic destinations..." />
          ) : destError ? (
            <div className="bg-white rounded-4 p-4 text-center border">
              <p className="text-muted small mb-3">{destError}</p>
              <button
                type="button"
                onClick={loadHomeData}
                className="btn btn-wanderly-primary btn-sm d-inline-flex align-items-center gap-2"
              >
                <RefreshCw size={14} /> Retry
              </button>
            </div>
          ) : destinations.length === 0 ? (
            <div className="bg-white rounded-4 p-4 text-center border text-muted small">
              No featured destinations found yet.
            </div>
          ) : (
            <div className="row g-4">
              {destinations.map((dest) => (
                <div key={dest.id} className="col-md-6 col-lg-4">
                  <DestinationCard destination={dest} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Featured Tour Packages */}
      <FeaturedToursSection
        tours={tours}
        loading={loading}
        error={tourError}
        onRetry={loadHomeData}
      />

      <WhyChooseUs />
      <TravelExperiences />
      <HowItWorks />
      <TestimonialsSection reviews={reviews} />
      <TravelBlogSection posts={blogs} />
      <NewsletterSection />
    </>
  );
}
