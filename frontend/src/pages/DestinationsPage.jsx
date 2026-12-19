import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { destinationService } from '../services/destinationService';
import DestinationCard from '../components/destinations/DestinationCard';
import Loader from '../components/common/Loader';
import { useDebounce } from '../hooks/useDebounce';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function DestinationsPage() {
  useDocumentTitle('Destinations');
  const [destinations, setDestinations] = useState([]);
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const debouncedSearch = useDebounce(search, 300);

  const regions = [
    '',
    'Southeast Asia',
    'Western Europe',
    'Central Europe',
    'Middle East',
    'Indian Ocean',
    'South Asia',
    'Mediterranean',
    'East Asia',
  ];

  useEffect(() => {
    let active = true;
    setLoading(true);
    destinationService
      .getAll({ search: debouncedSearch, region })
      .then((data) => {
        if (active) {
          setDestinations(data);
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
  }, [debouncedSearch, region]);

  return (
    <>
      <section className="section-padding text-white" style={{ backgroundColor: '#102A43' }}>
        <div className="container py-3 text-center">
          <span
            className="eyebrow-badge mb-3"
            style={{ backgroundColor: 'rgba(242,232,213,0.2)', color: '#F2E8D5' }}
          >
            Worldwide Portfolio
          </span>
          <h1 className="display-5 fw-bold text-white mb-2">Explore Iconic Destinations</h1>
          <p className="opacity-80 mb-0 mx-auto" style={{ maxWidth: 620 }}>
            Discover handpicked countries and regions selected for beauty, culture, and hospitality.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#F5F7F8' }}>
        <div className="container">
          {/* Search & Region Filter */}
          <div className="bg-white rounded-4 shadow-sm p-3 p-md-4 mb-5 border">
            <div className="row g-3 align-items-center">
              <div className="col-md-7">
                <div className="input-group">
                  <span className="input-group-text bg-light border-0">
                    <Search size={18} style={{ color: '#0E8A83' }} />
                  </span>
                  <input
                    type="text"
                    className="form-control bg-light border-0 py-2"
                    placeholder="Search by destination, country, or keyword..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>
              <div className="col-md-5">
                <select
                  className="form-select bg-light border-0 py-2"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                >
                  <option value="">All Regions</option>
                  {regions
                    .filter(Boolean)
                    .map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                </select>
              </div>
            </div>
          </div>

          {loading ? (
            <Loader text="Searching destinations..." />
          ) : error ? (
            <div className="alert alert-danger rounded-4">{error}</div>
          ) : destinations.length === 0 ? (
            <div className="text-center py-5 bg-white rounded-4 border">
              <h4 className="fw-bold mb-2">No matching destinations found</h4>
              <p className="text-muted mb-3">Try clearing your search or choosing another region.</p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setRegion('');
                }}
                className="btn btn-wanderly-primary btn-sm"
              >
                Reset Filters
              </button>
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
    </>
  );
}
