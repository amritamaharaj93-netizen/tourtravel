import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, RotateCcw } from 'lucide-react';
import { tourService } from '../services/tourService';
import { destinationService } from '../services/destinationService';
import TourCard from '../components/tours/TourCard';
import Loader from '../components/common/Loader';
import { useDebounce } from '../hooks/useDebounce';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const CATEGORIES = [
  'Adventure Tours',
  'Honeymoon Packages',
  'Family Holidays',
  'Luxury Travel',
  'Cultural Tours',
  'Beach Vacations',
];

export default function ToursPage() {
  useDocumentTitle('Tour Packages');
  const [searchParams, setSearchParams] = useSearchParams();

  const [tours, setTours] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [destination, setDestination] = useState(searchParams.get('destination') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'featured');

  const debouncedSearch = useDebounce(search, 300);

  useEffect(() => {
    destinationService.getAll().then(setDestinations).catch(() => {});
  }, []);

  useEffect(() => {
    const nextParams = new URLSearchParams();
    if (debouncedSearch) nextParams.set('search', debouncedSearch);
    if (destination) nextParams.set('destination', destination);
    if (category) nextParams.set('category', category);
    if (maxPrice) nextParams.set('maxPrice', maxPrice);
    if (sort && sort !== 'featured') nextParams.set('sort', sort);
    setSearchParams(nextParams, { replace: true });

    let active = true;
    setLoading(true);
    tourService
      .getAll({
        search: debouncedSearch,
        destination,
        category,
        maxPrice,
        sort,
      })
      .then((data) => {
        if (active) {
          setTours(data);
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
  }, [debouncedSearch, destination, category, maxPrice, sort, setSearchParams]);

  const resetFilters = () => {
    setSearch('');
    setDestination('');
    setCategory('');
    setMaxPrice('');
    setSort('featured');
  };

  return (
    <>
      <section className="section-padding text-white" style={{ backgroundColor: '#102A43' }}>
        <div className="container py-3 text-center">
          <span
            className="eyebrow-badge mb-3"
            style={{ backgroundColor: 'rgba(242,232,213,0.2)', color: '#F2E8D5' }}
          >
            Handcrafted Itineraries
          </span>
          <h1 className="display-5 fw-bold text-white mb-2">Discover Our Tour Packages</h1>
          <p className="opacity-80 mb-0 mx-auto" style={{ maxWidth: 620 }}>
            Filter by destination, travel style, or budget to find your ideal escape.
          </p>
        </div>
      </section>

      <section className="section-padding" style={{ backgroundColor: '#F5F7F8' }}>
        <div className="container">
          {/* Filter Bar */}
          <div className="bg-white rounded-4 shadow-sm p-4 mb-5 border">
            <div className="d-flex align-items-center justify-content-between mb-3">
              <div className="d-flex align-items-center gap-2 fw-semibold" style={{ color: '#102A43' }}>
                <Filter size={17} style={{ color: '#0E8A83' }} />
                Filter Tour Packages
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="btn btn-sm btn-link text-decoration-none d-inline-flex align-items-center gap-1"
                style={{ color: '#0E8A83' }}
              >
                <RotateCcw size={14} /> Reset
              </button>
            </div>

            <div className="row g-3">
              <div className="col-lg-3 col-md-6">
                <div className="input-group">
                  <span className="input-group-text bg-light border-0">
                    <Search size={16} style={{ color: '#0E8A83' }} />
                  </span>
                  <input
                    type="text"
                    className="form-control bg-light border-0"
                    placeholder="Search tours..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="col-lg-3 col-md-6">
                <select
                  className="form-select bg-light border-0"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                >
                  <option value="">All Destinations</option>
                  {destinations.map((d) => (
                    <option key={d.id} value={d.slug}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-lg-2 col-md-4">
                <select
                  className="form-select bg-light border-0"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">All Experiences</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-lg-2 col-md-4">
                <select
                  className="form-select bg-light border-0"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                >
                  <option value="">Any Budget</option>
                  <option value="1200">Under ₹1,200</option>
                  <option value="2000">Under ₹2,000</option>
                  <option value="2800">Under ₹2,800</option>
                  <option value="3500">Under ₹3,500</option>
                </select>
              </div>

              <div className="col-lg-2 col-md-4">
                <select
                  className="form-select bg-light border-0"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                >
                  <option value="featured">Featured First</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="duration">Shortest Duration</option>
                </select>
              </div>
            </div>
          </div>

          {loading ? (
            <Loader text="Finding your ideal tour packages..." />
          ) : error ? (
            <div className="alert alert-danger rounded-4">{error}</div>
          ) : tours.length === 0 ? (
            <div className="bg-white rounded-4 p-5 text-center border">
              <h4 className="fw-bold mb-2">No tours match these filters</h4>
              <p className="text-muted mb-3">Adjust your budget or experience filter to view more trips.</p>
              <button type="button" onClick={resetFilters} className="btn btn-wanderly-primary btn-sm">
                Show All Tours
              </button>
            </div>
          ) : (
            <>
              <p className="small text-muted mb-4">
                Showing <strong>{tours.length}</strong> curated tour package(s)
              </p>
              <div className="row g-4">
                {tours.map((tour) => (
                  <div key={tour.id} className="col-md-6 col-lg-4">
                    <TourCard tour={tour} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
