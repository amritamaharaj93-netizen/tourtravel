import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle2, CloudSun, Coins, Languages, MapPin } from 'lucide-react';
import { destinationService } from '../services/destinationService';
import TourCard from '../components/tours/TourCard';
import Loader from '../components/common/Loader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function DestinationDetailsPage() {
  const { idOrSlug } = useParams();
  const [destination, setDestination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useDocumentTitle(destination?.name || 'Destination Details');

  useEffect(() => {
    let active = true;
    setLoading(true);
    destinationService
      .getByIdOrSlug(idOrSlug)
      .then((data) => {
        if (active) {
          setDestination(data);
          setError('');
        }
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [idOrSlug]);

  if (loading) return <Loader fullHeight text="Loading destination guide..." />;
  if (error || !destination) {
    return (
      <div className="container py-5 text-center">
        <h2 className="fw-bold mb-3">Destination Not Found</h2>
        <p className="text-muted mb-4">{error || 'This destination may no longer be available.'}</p>
        <Link to="/destinations" className="btn btn-wanderly-primary">
          Back to Destinations
        </Link>
      </div>
    );
  }

  const facts = [
    { icon: Calendar, label: 'Best Time to Visit', value: destination.best_time_to_visit || 'Year-round' },
    { icon: Coins, label: 'Currency', value: destination.currency || 'Local Currency' },
    { icon: Languages, label: 'Language', value: destination.language || 'Local & English' },
    { icon: CloudSun, label: 'Climate', value: destination.climate || 'Pleasant' },
  ];

  return (
    <>
      <section
        className="position-relative d-flex align-items-end text-white"
        style={{
          minHeight: '55vh',
          backgroundImage: `url("${destination.image_url}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="position-absolute top-0 start-0 w-100 h-100 hero-overlay" />
        <div className="container position-relative py-5" style={{ zIndex: 2 }}>
          <Link
            to="/destinations"
            className="btn btn-sm btn-light rounded-pill px-3 mb-3 d-inline-flex align-items-center gap-1"
          >
            <ArrowLeft size={15} /> All Destinations
          </Link>
          <div className="d-flex align-items-center gap-2 mb-2">
            <MapPin size={18} style={{ color: '#F28C6B' }} />
            <span className="fw-medium">
              {destination.country} • {destination.region}
            </span>
          </div>
          <h1 className="display-4 fw-bold text-white mb-2">{destination.name}</h1>
          <p className="lead opacity-90 mb-0" style={{ maxWidth: 680 }}>
            {destination.short_description}
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#F5F7F8' }}>
        <div className="container">
          {/* Quick Facts */}
          <div className="row g-3 mb-5">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="col-sm-6 col-lg-3">
                <div className="bg-white rounded-4 p-4 shadow-sm border h-100">
                  <Icon size={22} style={{ color: '#0E8A83' }} className="mb-2" />
                  <div className="small text-muted">{label}</div>
                  <div className="fw-semibold" style={{ color: '#102A43' }}>
                    {value}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="row g-5 mb-5">
            <div className="col-lg-7">
              <div className="bg-white rounded-4 p-4 p-md-5 shadow-sm border h-100">
                <h2 className="h3 fw-bold mb-3">About {destination.name}</h2>
                <p className="text-muted lh-lg mb-4">{destination.description}</p>

                {destination.highlights_json?.length > 0 && (
                  <>
                    <h5 className="fw-bold font-sans mb-3">Signature Highlights</h5>
                    <div className="row g-2">
                      {destination.highlights_json.map((item) => (
                        <div key={item} className="col-sm-6">
                          <div className="d-flex align-items-start gap-2 small">
                            <CheckCircle2
                              size={17}
                              className="flex-shrink-0 mt-1"
                              style={{ color: '#0E8A83' }}
                            />
                            <span>{item}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="col-lg-5">
              <div className="bg-white rounded-4 p-4 shadow-sm border h-100">
                <h5 className="fw-bold font-sans mb-3">Destination Gallery</h5>
                <div className="row g-3">
                  {(destination.gallery_json?.length
                    ? destination.gallery_json
                    : [destination.image_url]
                  ).map((imgUrl, idx) => (
                    <div key={idx} className={idx === 0 ? 'col-12' : 'col-6'}>
                      <img
                        src={imgUrl}
                        alt={`${destination.name} view ${idx + 1}`}
                        className="w-100 rounded-3 object-fit-cover"
                        style={{ height: idx === 0 ? 210 : 130 }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tours in this Destination */}
          <div>
            <h2 className="h3 fw-bold mb-4">Curated Tours in {destination.name}</h2>
            {destination.tours?.length ? (
              <div className="row g-4">
                {destination.tours.map((tour) => (
                  <div key={tour.id} className="col-md-6 col-lg-4">
                    <TourCard tour={tour} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-4 p-5 text-center border">
                <p className="text-muted mb-3">
                  No standard packages listed yet—let our concierge build a bespoke itinerary for{' '}
                  {destination.name}.
                </p>
                <Link to="/contact" className="btn btn-wanderly-accent btn-sm">
                  Request Custom Plan
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
