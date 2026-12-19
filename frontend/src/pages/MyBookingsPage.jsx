import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Eye, MapPin, Users, XCircle } from 'lucide-react';
import { bookingService } from '../services/bookingService';
import { useToast } from '../context/ToastContext';
import Loader from '../components/common/Loader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function MyBookingsPage() {
  useDocumentTitle('My Bookings');
  const { showSuccess, showError } = useToast();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);

  const loadBookings = async () => {
    try {
      const data = await bookingService.getMyBookings();
      setBookings(data);
    } catch (err) {
      showError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleViewDetails = async (id) => {
    try {
      const detail = await bookingService.getById(id);
      setSelectedBooking(detail);
    } catch (err) {
      showError(err.message);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    setCancellingId(id);
    try {
      const res = await bookingService.cancel(id);
      showSuccess(res.message);
      await loadBookings();
      if (selectedBooking?.id === id) setSelectedBooking(res.data);
    } catch (err) {
      showError(err.message);
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) return <Loader text="Loading your booking history..." />;

  return (
    <div className="d-flex flex-column gap-4">
      <div className="bg-white rounded-4 p-4 border shadow-sm d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div>
          <h3 className="fw-bold mb-1">My Bookings</h3>
          <p className="small text-muted mb-0">View references, traveler manifests, and trip status.</p>
        </div>
        <Link to="/tours" className="btn btn-wanderly-accent btn-sm">
          Book Another Trip
        </Link>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-4 p-5 border text-center">
          <h5 className="fw-bold mb-2">No Bookings Yet</h5>
          <p className="text-muted small mb-3">Ready to start your next adventure?</p>
          <Link to="/tours" className="btn btn-wanderly-primary btn-sm">
            Explore Tours
          </Link>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {bookings.map((b) => (
            <div key={b.id} className="bg-white rounded-4 p-4 border shadow-sm">
              <div className="row g-3 align-items-center">
                <div className="col-md-3">
                  <img
                    src={b.tour_image}
                    alt={b.tour_title}
                    className="w-100 rounded-3 object-fit-cover"
                    style={{ height: 130 }}
                  />
                </div>
                <div className="col-md-6">
                  <div className="d-flex flex-wrap align-items-center gap-2 mb-1">
                    <span className="badge rounded-pill" style={{ backgroundColor: '#F2E8D5', color: '#102A43' }}>
                      {b.booking_reference}
                    </span>
                    <span
                      className={`badge rounded-pill text-capitalize ${
                        b.status === 'confirmed'
                          ? 'bg-success'
                          : b.status === 'cancelled'
                          ? 'bg-danger'
                          : b.status === 'completed'
                          ? 'bg-primary'
                          : 'bg-warning text-dark'
                      }`}
                    >
                      {b.status}
                    </span>
                  </div>
                  <h5 className="fw-bold font-sans mb-2">{b.tour_title}</h5>
                  <div className="d-flex flex-wrap gap-3 small text-muted">
                    <span>
                      <MapPin size={14} className="me-1 d-inline" style={{ color: '#0E8A83' }} />
                      {b.destination_name}
                    </span>
                    <span>
                      <Calendar size={14} className="me-1 d-inline" style={{ color: '#0E8A83' }} />
                      {b.travel_date}
                    </span>
                    <span>
                      <Users size={14} className="me-1 d-inline" style={{ color: '#0E8A83' }} />
                      {b.num_travelers} Traveler(s)
                    </span>
                  </div>
                </div>
                <div className="col-md-3 text-md-end">
                  <div className="small text-muted">Total Amount</div>
                  <div className="fs-4 fw-bold mb-3" style={{ color: '#102A43' }}>
                    ₹{Number(b.total_amount).toLocaleString('en-IN')}
                  </div>
                  <div className="d-flex flex-wrap justify-content-md-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleViewDetails(b.id)}
                      className="btn btn-sm btn-outline-secondary rounded-pill px-3 d-inline-flex align-items-center gap-1"
                    >
                      <Eye size={14} /> Details
                    </button>
                    {b.status !== 'cancelled' && b.status !== 'completed' && (
                      <button
                        type="button"
                        disabled={cancellingId === b.id}
                        onClick={() => handleCancel(b.id)}
                        className="btn btn-sm btn-outline-danger rounded-pill px-3 d-inline-flex align-items-center gap-1"
                      >
                        <XCircle size={14} />
                        {cancellingId === b.id ? 'Cancelling...' : 'Cancel'}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Details Modal */}
      {selectedBooking && (
        <div
          className="modal d-block"
          style={{ backgroundColor: 'rgba(16, 42, 67, 0.55)' }}
          onClick={() => setSelectedBooking(null)}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content rounded-4 border-0 shadow-lg">
              <div className="modal-header border-bottom px-4 py-3">
                <div>
                  <h5 className="modal-title fw-bold font-sans mb-0">
                    Booking {selectedBooking.booking_reference}
                  </h5>
                  <small className="text-muted">{selectedBooking.tour_title}</small>
                </div>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedBooking(null)}
                />
              </div>
              <div className="modal-body p-4">
                <div className="row g-3 small mb-4">
                  <div className="col-sm-4">
                    <div className="text-muted">Travel Date</div>
                    <div className="fw-semibold">{selectedBooking.travel_date}</div>
                  </div>
                  <div className="col-sm-4">
                    <div className="text-muted">Status</div>
                    <div className="fw-semibold text-capitalize">{selectedBooking.status}</div>
                  </div>
                  <div className="col-sm-4">
                    <div className="text-muted">Payment</div>
                    <div className="fw-semibold text-capitalize">{selectedBooking.payment_status}</div>
                  </div>
                  <div className="col-sm-6">
                    <div className="text-muted">Contact Email</div>
                    <div className="fw-semibold">{selectedBooking.contact_email}</div>
                  </div>
                  <div className="col-sm-6">
                    <div className="text-muted">Contact Phone</div>
                    <div className="fw-semibold">{selectedBooking.contact_phone}</div>
                  </div>
                  {selectedBooking.special_requests && (
                    <div className="col-12">
                      <div className="text-muted">Special Requests</div>
                      <div className="fw-medium">{selectedBooking.special_requests}</div>
                    </div>
                  )}
                </div>

                {selectedBooking.travelers?.length > 0 && (
                  <>
                    <h6 className="fw-bold font-sans mb-2">Traveler Manifest</h6>
                    <div className="table-responsive">
                      <table className="table table-sm table-bordered small mb-0">
                        <thead className="table-light">
                          <tr>
                            <th>Full Name</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>Nationality</th>
                          </tr>
                        </thead>
                        <tbody>
                          {selectedBooking.travelers.map((t) => (
                            <tr key={t.id}>
                              <td>{t.full_name}</td>
                              <td>{t.age}</td>
                              <td>{t.gender}</td>
                              <td>{t.nationality || '—'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </>
                )}
              </div>
              <div className="modal-footer border-top px-4 py-3">
                <button
                  type="button"
                  className="btn btn-wanderly-primary btn-sm"
                  onClick={() => setSelectedBooking(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
