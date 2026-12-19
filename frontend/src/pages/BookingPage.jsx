import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Calendar, CheckCircle2, MapPin, ShieldCheck, Users } from 'lucide-react';
import { tourService } from '../services/tourService';
import { bookingService } from '../services/bookingService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Loader from '../components/common/Loader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

function makeTraveler(defaultName = '', defaultCountry = '') {
  return {
    full_name: defaultName,
    age: 30,
    gender: 'Other',
    passport_number: '',
    nationality: defaultCountry,
  };
}

export default function BookingPage() {
  const { tourSlug } = useParams();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const { showSuccess, showError } = useToast();

  const initialCount = Math.max(1, Number(searchParams.get('travelers')) || 2);
  const initialDate = searchParams.get('date') || '';

  const [tour, setTour] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const [travelDate, setTravelDate] = useState(initialDate);
  const [numTravelers, setNumTravelers] = useState(initialCount);
  const [contactEmail, setContactEmail] = useState(user?.email || '');
  const [contactPhone, setContactPhone] = useState(user?.phone || '');
  const [specialRequests, setSpecialRequests] = useState('');
  const [travelers, setTravelers] = useState(() =>
    Array.from({ length: initialCount }, (_, idx) =>
      makeTraveler(idx === 0 ? user?.full_name || '' : '', user?.country || '')
    )
  );

  useDocumentTitle(tour ? `Book: ${tour.title}` : 'Book Your Tour');

  useEffect(() => {
    setLoading(true);
    tourService
      .getByIdOrSlug(tourSlug)
      .then((data) => {
        setTour(data);
        if (initialCount > data.max_group_size) {
          setNumTravelers(data.max_group_size);
        }
      })
      .catch((err) => showError(err.message))
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tourSlug]);

  const handleTravelerCountChange = (count) => {
    const val = Number(count);
    setNumTravelers(val);
    setTravelers((prev) => {
      if (val > prev.length) {
        return [
          ...prev,
          ...Array.from({ length: val - prev.length }, () => makeTraveler('', user?.country || '')),
        ];
      }
      return prev.slice(0, val);
    });
  };

  const updateTravelerField = (index, field, value) => {
    setTravelers((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, [field]: value } : item))
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!travelDate) {
      showError('Please select your departure date.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await bookingService.create({
        tour_id: tour.id,
        travel_date: travelDate,
        num_travelers: numTravelers,
        contact_email: contactEmail,
        contact_phone: contactPhone,
        special_requests: specialRequests,
        travelers,
      });
      setConfirmedBooking(res.data);
      showSuccess(res.message);
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loader fullHeight text="Preparing your reservation..." />;
  if (!tour) {
    return (
      <div className="container py-5 text-center">
        <h3 className="fw-bold mb-3">Tour package not found</h3>
        <Link to="/tours" className="btn btn-wanderly-primary">
          Browse Tours
        </Link>
      </div>
    );
  }

  if (confirmedBooking) {
    return (
      <section className="section-padding" style={{ backgroundColor: '#F5F7F8', minHeight: '80vh' }}>
        <div className="container py-4" style={{ maxWidth: 720 }}>
          <div className="bg-white rounded-4 shadow-lg border p-4 p-md-5 text-center">
            <div
              className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3 text-white"
              style={{ width: 68, height: 68, backgroundColor: '#0E8A83' }}
            >
              <CheckCircle2 size={36} />
            </div>
            <span className="eyebrow-badge mb-2">Reservation Confirmed</span>
            <h1 className="h2 fw-bold mb-2">Your Journey Awaits!</h1>
            <p className="text-muted mb-4">
              Thank you for booking with Wanderly. Your reservation reference is:
            </p>
            <div
              className="py-3 px-4 rounded-4 d-inline-block fw-bold fs-4 mb-4"
              style={{ backgroundColor: '#F2E8D5', color: '#102A43', letterSpacing: '0.06em' }}
            >
              {confirmedBooking.booking_reference}
            </div>

            <div className="text-start rounded-4 p-4 mb-4 border" style={{ backgroundColor: '#F5F7F8' }}>
              <div className="row g-3 small">
                <div className="col-sm-6">
                  <div className="text-muted">Tour Package</div>
                  <div className="fw-semibold">{confirmedBooking.tour_title}</div>
                </div>
                <div className="col-sm-6">
                  <div className="text-muted">Departure Date</div>
                  <div className="fw-semibold">{confirmedBooking.travel_date}</div>
                </div>
                <div className="col-sm-6">
                  <div className="text-muted">Travelers</div>
                  <div className="fw-semibold">{confirmedBooking.num_travelers} Traveler(s)</div>
                </div>
                <div className="col-sm-6">
                  <div className="text-muted">Total Paid</div>
                  <div className="fw-bold" style={{ color: '#0E8A83' }}>
                    ₹{Number(confirmedBooking.total_amount).toLocaleString('en-IN')}
                  </div>
                </div>
              </div>
            </div>

            <div className="d-flex flex-wrap justify-content-center gap-3">
              <Link to="/my-bookings" className="btn btn-wanderly-primary">
                View My Bookings
              </Link>
              <Link to="/tours" className="btn btn-outline-secondary rounded-pill px-4">
                Explore More Tours
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const unitPrice = Number(tour.discount_price || tour.price_per_person);
  const totalAmount = unitPrice * numTravelers;

  return (
    <section className="section-padding" style={{ backgroundColor: '#F5F7F8' }}>
      <div className="container">
        <div className="mb-4">
          <span className="eyebrow-badge mb-2">Secure Checkout</span>
          <h1 className="h2 fw-bold mb-1">Complete Your Tour Booking</h1>
          <p className="text-muted small mb-0">
            Provide traveler information and receive instant confirmation.
          </p>
        </div>

        <div className="row g-4">
          <div className="col-lg-8">
            <form onSubmit={handleSubmit} className="d-flex flex-column gap-4">
              {/* Trip Details */}
              <div className="bg-white rounded-4 p-4 shadow-sm border">
                <h5 className="fw-bold font-sans mb-3">1. Trip Schedule &amp; Contact</h5>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">
                      <Calendar size={14} className="me-1" style={{ color: '#0E8A83' }} />
                      Departure Date *
                    </label>
                    <input
                      type="date"
                      required
                      className="form-control"
                      min={new Date().toISOString().split('T')[0]}
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">
                      <Users size={14} className="me-1" style={{ color: '#0E8A83' }} />
                      Number of Travelers *
                    </label>
                    <select
                      className="form-select"
                      value={numTravelers}
                      onChange={(e) => handleTravelerCountChange(e.target.value)}
                    >
                      {Array.from({ length: tour.max_group_size }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n}>
                          {n} {n === 1 ? 'Traveler' : 'Travelers'}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Contact Email *</label>
                    <input
                      type="email"
                      required
                      className="form-control"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Contact Phone *</label>
                    <input
                      type="tel"
                      required
                      className="form-control"
                      placeholder="+1 (555) 123-4567"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Traveler Manifest */}
              <div className="bg-white rounded-4 p-4 shadow-sm border">
                <h5 className="fw-bold font-sans mb-3">2. Traveler Details</h5>
                <div className="d-flex flex-column gap-3">
                  {travelers.map((t, index) => (
                    <div
                      key={index}
                      className="p-3 rounded-3 border"
                      style={{ backgroundColor: '#F5F7F8' }}
                    >
                      <div className="small fw-bold mb-2" style={{ color: '#0E8A83' }}>
                        Traveler #{index + 1}
                      </div>
                      <div className="row g-3">
                        <div className="col-md-5">
                          <label className="form-label small">Full Name (as on Passport) *</label>
                          <input
                            type="text"
                            required
                            className="form-control"
                            value={t.full_name}
                            onChange={(e) => updateTravelerField(index, 'full_name', e.target.value)}
                          />
                        </div>
                        <div className="col-md-2">
                          <label className="form-label small">Age *</label>
                          <input
                            type="number"
                            required
                            min={1}
                            max={110}
                            className="form-control"
                            value={t.age}
                            onChange={(e) => updateTravelerField(index, 'age', e.target.value)}
                          />
                        </div>
                        <div className="col-md-2">
                          <label className="form-label small">Gender</label>
                          <select
                            className="form-select"
                            value={t.gender}
                            onChange={(e) => updateTravelerField(index, 'gender', e.target.value)}
                          >
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                        <div className="col-md-3">
                          <label className="form-label small">Nationality</label>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="e.g. British"
                            value={t.nationality}
                            onChange={(e) =>
                              updateTravelerField(index, 'nationality', e.target.value)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Special Requests */}
              <div className="bg-white rounded-4 p-4 shadow-sm border">
                <h5 className="fw-bold font-sans mb-3">3. Special Requests (Optional)</h5>
                <textarea
                  rows={3}
                  className="form-control"
                  placeholder="Dietary preferences, anniversary celebrations, accessibility notes..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-wanderly-accent btn-lg py-3"
              >
                {submitting
                  ? 'Confirming Reservation...'
                  : `Confirm & Reserve (₹${totalAmount.toLocaleString('en-IN')})`}
              </button>
            </form>
          </div>

          {/* Summary Sidebar */}
          <div className="col-lg-4">
            <div className="bg-white rounded-4 shadow-sm border overflow-hidden sticky-top" style={{ top: 95 }}>
              <img
                src={tour.image_url}
                alt={tour.title}
                className="w-100 object-fit-cover"
                style={{ height: 190 }}
              />
              <div className="p-4">
                <span className="small fw-semibold" style={{ color: '#0E8A83' }}>
                  {tour.category}
                </span>
                <h5 className="fw-bold mt-1 mb-2">{tour.title}</h5>
                <div className="small text-muted d-flex align-items-center gap-1 mb-3">
                  <MapPin size={14} style={{ color: '#0E8A83' }} />
                  {tour.destination_name} • {tour.duration_label}
                </div>

                <hr />

                <div className="d-flex justify-content-between small mb-2">
                  <span className="text-muted">Price per traveler</span>
                  <span className="fw-semibold">₹{unitPrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="d-flex justify-content-between small mb-2">
                  <span className="text-muted">Travelers</span>
                  <span className="fw-semibold">× {numTravelers}</span>
                </div>
                <div className="d-flex justify-content-between small mb-3">
                  <span className="text-muted">Taxes &amp; concierge fees</span>
                  <span className="text-success fw-semibold">Included</span>
                </div>

                <div
                  className="p-3 rounded-3 d-flex justify-content-between align-items-center mb-3"
                  style={{ backgroundColor: '#F5F7F8' }}
                >
                  <span className="fw-bold">Total Amount</span>
                  <span className="fs-4 fw-bold" style={{ color: '#102A43' }}>
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="small text-muted d-flex align-items-center gap-2">
                  <ShieldCheck size={16} style={{ color: '#0E8A83' }} />
                  Free cancellation on eligible bookings.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
