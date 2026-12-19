import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  MapPin,
  ShieldCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { tourService } from '../services/tourService';
import { publicService } from '../services/publicService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Loader from '../components/common/Loader';
import RatingStars from '../components/common/RatingStars';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function TourDetailsPage() {
  const { idOrSlug } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { showSuccess, showError } = useToast();

  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Quick booking widget state
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState(2);

  // Review submission state
  const [reviewForm, setReviewForm] = useState({ rating: 5, title: '', comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);

  useDocumentTitle(tour?.title || 'Tour Details');

  const fetchTour = async () => {
    try {
      const data = await tourService.getByIdOrSlug(idOrSlug);
      setTour(data);
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchTour();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idOrSlug]);

  const handleQuickBook = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (travelDate) params.set('date', travelDate);
    if (travelers) params.set('travelers', String(travelers));
    navigate(`/book/${tour.slug}?${params.toString()}`);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setSubmittingReview(true);
    try {
      const res = await publicService.createReview({
        tour_id: tour.id,
        rating: Number(reviewForm.rating),
        title: reviewForm.title,
        comment: reviewForm.comment,
      });
      showSuccess(res.message);
      setReviewForm({ rating: 5, title: '', comment: '' });
      await fetchTour();
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <Loader fullHeight text="Loading itinerary details..." />;
  if (error || !tour) {
    return (
      <div className="container py-5 text-center">
        <h2 className="fw-bold mb-3">Tour Package Not Found</h2>
        <p className="text-muted mb-4">{error || 'This tour package is currently unavailable.'}</p>
        <Link to="/tours" className="btn btn-wanderly-primary">
          Browse All Tours
        </Link>
      </div>
    );
  }

  const effectivePrice = tour.discount_price || tour.price_per_person;

  return (
    <div style={{ backgroundColor: '#F5F7F8' }}>
      {/* Hero Banner */}
      <section
        className="position-relative d-flex align-items-end text-white"
        style={{
          minHeight: '52vh',
          backgroundImage: `url("${tour.image_url}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="position-absolute top-0 start-0 w-100 h-100 hero-overlay" />
        <div className="container position-relative py-5" style={{ zIndex: 2 }}>
          <Link
            to="/tours"
            className="btn btn-sm btn-light rounded-pill px-3 mb-3 d-inline-flex align-items-center gap-1"
          >
            <ArrowLeft size={15} /> All Tours
          </Link>
          <div className="d-flex flex-wrap align-items-center gap-2 mb-2">
            <span className="badge rounded-pill px-3 py-2" style={{ backgroundColor: '#0E8A83' }}>
              {tour.category}
            </span>
            <span className="small d-inline-flex align-items-center gap-1">
              <MapPin size={15} style={{ color: '#F28C6B' }} />
              {tour.destination_name}
            </span>
          </div>
          <h1 className="display-5 fw-bold text-white mb-3">{tour.title}</h1>
          <div className="d-flex flex-wrap align-items-center gap-4 small">
            <span className="d-inline-flex align-items-center gap-1">
              <Clock size={16} /> {tour.duration_label}
            </span>
            <span className="d-inline-flex align-items-center gap-1">
              <Users size={16} /> Max {tour.max_group_size} Travelers
            </span>
            <span className="px-2 py-1 rounded bg-white text-dark fw-semibold">
              ★ {Number(tour.rating_avg).toFixed(1)} ({tour.reviews_count} reviews)
            </span>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row g-5">
            {/* Main Details */}
            <div className="col-lg-8">
              <div className="bg-white rounded-4 p-4 p-md-5 shadow-sm border mb-4">
                <h3 className="fw-bold mb-3">Journey Overview</h3>
                <p className="text-muted lh-lg mb-0">{tour.overview}</p>
              </div>

              {/* Day-by-day Itinerary */}
              {tour.itinerary_json?.length > 0 && (
                <div className="bg-white rounded-4 p-4 p-md-5 shadow-sm border mb-4">
                  <h3 className="fw-bold mb-4">Day-by-Day Itinerary</h3>
                  <div className="d-flex flex-column gap-3">
                    {tour.itinerary_json.map((item) => (
                      <div
                        key={item.day}
                        className="p-3 p-md-4 rounded-4 border-start border-4"
                        style={{ backgroundColor: '#F5F7F8', borderColor: '#0E8A83' }}
                      >
                        <div className="small fw-bold text-uppercase mb-1" style={{ color: '#0E8A83' }}>
                          Day {item.day}
                        </div>
                        <h6 className="fw-bold font-sans mb-1" style={{ color: '#102A43' }}>
                          {item.title}
                        </h6>
                        <p className="small text-muted mb-0">{item.details}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Inclusions & Exclusions */}
              <div className="row g-4 mb-4">
                <div className="col-md-6">
                  <div className="bg-white rounded-4 p-4 shadow-sm border h-100">
                    <h5 className="fw-bold font-sans mb-3">What’s Included</h5>
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-0 small">
                      {(tour.inclusions_json || []).map((inc) => (
                        <li key={inc} className="d-flex align-items-start gap-2">
                          <Check size={16} className="flex-shrink-0 mt-1" style={{ color: '#0E8A83' }} />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="bg-white rounded-4 p-4 shadow-sm border h-100">
                    <h5 className="fw-bold font-sans mb-3">Not Included</h5>
                    <ul className="list-unstyled d-flex flex-column gap-2 mb-0 small text-muted">
                      {(tour.exclusions_json || []).map((exc) => (
                        <li key={exc} className="d-flex align-items-start gap-2">
                          <XCircle size={16} className="flex-shrink-0 mt-1 text-danger opacity-75" />
                          <span>{exc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Reviews */}
              <div className="bg-white rounded-4 p-4 p-md-5 shadow-sm border">
                <h3 className="fw-bold mb-4">Traveler Reviews ({tour.reviews?.length || 0})</h3>

                {tour.reviews?.length ? (
                  <div className="d-flex flex-column gap-4 mb-5">
                    {tour.reviews.map((rev) => (
                      <div key={rev.id} className="pb-4 border-bottom">
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <div className="d-flex align-items-center gap-3">
                            <img
                              src={
                                rev.reviewer_avatar ||
                                rev.user_avatar ||
                                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                  rev.reviewer_name
                                )}&background=102A43&color=fff`
                              }
                              alt={rev.reviewer_name}
                              className="rounded-circle object-fit-cover"
                              style={{ width: 44, height: 44 }}
                            />
                            <div>
                              <div className="fw-semibold small">{rev.reviewer_name}</div>
                              <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                                {rev.reviewer_location}
                              </div>
                            </div>
                          </div>
                          <RatingStars rating={rev.rating} showValue={false} />
                        </div>
                        <h6 className="fw-bold font-sans mb-1">{rev.title}</h6>
                        <p className="small text-muted mb-0">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted small mb-4">No reviews yet. Be the first to review this trip!</p>
                )}

                {isAuthenticated ? (
                  <form onSubmit={handleReviewSubmit} className="p-4 rounded-4" style={{ backgroundColor: '#F5F7F8' }}>
                    <h6 className="fw-bold font-sans mb-3">Share Your Experience</h6>
                    <div className="row g-3">
                      <div className="col-md-4">
                        <label className="form-label small fw-medium">Rating</label>
                        <select
                          className="form-select"
                          value={reviewForm.rating}
                          onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
                        >
                          {[5, 4, 3, 2, 1].map((r) => (
                            <option key={r} value={r}>
                              {r} Star{r > 1 ? 's' : ''}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="col-md-8">
                        <label className="form-label small fw-medium">Headline</label>
                        <input
                          type="text"
                          required
                          className="form-control"
                          placeholder="e.g. Truly unforgettable scenery"
                          value={reviewForm.title}
                          onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                        />
                      </div>
                      <div className="col-12">
                        <label className="form-label small fw-medium">Your Review</label>
                        <textarea
                          rows={3}
                          required
                          className="form-control"
                          placeholder="Tell fellow travelers what made this tour memorable..."
                          value={reviewForm.comment}
                          onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                        />
                      </div>
                      <div className="col-12">
                        <button
                          type="submit"
                          disabled={submittingReview}
                          className="btn btn-wanderly-teal btn-sm px-4"
                        >
                          {submittingReview ? 'Submitting...' : 'Submit Review'}
                        </button>
                      </div>
                    </div>
                  </form>
                ) : (
                  <div className="alert alert-light border rounded-4 small mb-0">
                    <Link to="/login" className="fw-semibold" style={{ color: '#0E8A83' }}>
                      Log in
                    </Link>{' '}
                    to leave a verified review for this tour package.
                  </div>
                )}
              </div>
            </div>

            {/* Sticky Booking Sidebar */}
            <div className="col-lg-4">
              <div className="bg-white rounded-4 p-4 shadow-lg border sticky-top" style={{ top: '95px' }}>
                <div className="d-flex align-items-baseline justify-content-between pb-3 mb-3 border-bottom">
                  <div>
                    <span className="small text-muted d-block">Price per traveler</span>
                    <span className="display-6 font-display fw-bold" style={{ color: '#102A43' }}>
                      ₹{Number(effectivePrice).toLocaleString('en-IN')}
                    </span>
                    {tour.discount_price && (
                      <span className="ms-2 small text-muted text-decoration-line-through">
                        ₹{Number(tour.price_per_person).toLocaleString('en-IN')}
                      </span>
                    )}
                  </div>
                  <span className="badge rounded-pill" style={{ backgroundColor: '#F2E8D5', color: '#102A43' }}>
                    {tour.difficulty}
                  </span>
                </div>

                <form onSubmit={handleQuickBook}>
                  <div className="mb-3">
                    <label className="form-label small fw-semibold">
                      <Calendar size={14} className="me-1" style={{ color: '#0E8A83' }} />
                      Preferred Departure Date
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      min={new Date().toISOString().split('T')[0]}
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="form-label small fw-semibold">
                      <Users size={14} className="me-1" style={{ color: '#0E8A83' }} />
                      Number of Travelers
                    </label>
                    <select
                      className="form-select"
                      value={travelers}
                      onChange={(e) => setTravelers(Number(e.target.value))}
                    >
                      {Array.from({ length: tour.max_group_size }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Traveler' : 'Travelers'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div
                    className="p-3 rounded-3 mb-4 d-flex justify-content-between align-items-center"
                    style={{ backgroundColor: '#F5F7F8' }}
                  >
                    <span className="small fw-medium">Estimated Total</span>
                    <span className="fs-5 fw-bold" style={{ color: '#0E8A83' }}>
                      ₹{(Number(effectivePrice) * travelers).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <button type="submit" className="btn btn-wanderly-accent w-100 py-3 mb-3">
                    Proceed to Book Now
                  </button>
                </form>

                <div className="d-flex align-items-center gap-2 small text-muted justify-content-center">
                  <ShieldCheck size={16} style={{ color: '#0E8A83' }} />
                  Best Price Guarantee • Instant Confirmation
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
