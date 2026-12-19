import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Compass, CreditCard, MapPin } from 'lucide-react';
import { bookingService } from '../services/bookingService';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/common/Loader';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function UserDashboardPage() {
  useDocumentTitle('My Dashboard');
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    bookingService
      .getMyBookings()
      .then(setBookings)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const activeBookings = bookings.filter((b) => b.status === 'confirmed' || b.status === 'pending');
  const totalSpent = bookings
    .filter((b) => b.status !== 'cancelled')
    .reduce((sum, b) => sum + Number(b.total_amount), 0);

  return (
    <div className="d-flex flex-column gap-4">
      <div
        className="rounded-4 p-4 p-md-5 text-white"
        style={{ background: 'linear-gradient(135deg, #102A43 0%, #0E8A83 100%)' }}
      >
        <h2 className="text-white fw-bold mb-1">Welcome back, {user?.full_name}</h2>
        <p className="opacity-85 small mb-3">
          Manage your upcoming itineraries, booking references, and personal travel profile.
        </p>
        <Link to="/tours" className="btn btn-wanderly-accent btn-sm">
          Explore New Tours
        </Link>
      </div>

      {/* Stats */}
      <div className="row g-3">
        <div className="col-sm-4">
          <div className="bg-white rounded-4 p-4 border shadow-sm">
            <CalendarCheck size={22} style={{ color: '#0E8A83' }} className="mb-2" />
            <div className="small text-muted">Total Bookings</div>
            <div className="fs-3 fw-bold" style={{ color: '#102A43' }}>
              {bookings.length}
            </div>
          </div>
        </div>
        <div className="col-sm-4">
          <div className="bg-white rounded-4 p-4 border shadow-sm">
            <Compass size={22} style={{ color: '#F28C6B' }} className="mb-2" />
            <div className="small text-muted">Upcoming Trips</div>
            <div className="fs-3 fw-bold" style={{ color: '#102A43' }}>
              {activeBookings.length}
            </div>
          </div>
        </div>
        <div className="col-sm-4">
          <div className="bg-white rounded-4 p-4 border shadow-sm">
            <CreditCard size={22} style={{ color: '#102A43' }} className="mb-2" />
            <div className="small text-muted">Total Travel Spend</div>
            <div className="fs-3 fw-bold" style={{ color: '#0E8A83' }}>
              ₹{totalSpent.toLocaleString('en-IN')}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded-4 p-4 border shadow-sm">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h5 className="fw-bold font-sans mb-0">Recent Reservations</h5>
          <Link to="/my-bookings" className="small fw-semibold" style={{ color: '#0E8A83' }}>
            View All
          </Link>
        </div>

        {loading ? (
          <Loader text="Loading your trips..." />
        ) : bookings.length === 0 ? (
          <div className="text-center py-4">
            <p className="text-muted small mb-3">You have not booked any tours yet.</p>
            <Link to="/tours" className="btn btn-wanderly-primary btn-sm">
              Discover Tours
            </Link>
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {bookings.slice(0, 3).map((b) => (
              <div
                key={b.id}
                className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 p-3 rounded-3 border"
                style={{ backgroundColor: '#F5F7F8' }}
              >
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={b.tour_image}
                    alt={b.tour_title}
                    className="rounded-3 object-fit-cover"
                    style={{ width: 64, height: 64 }}
                  />
                  <div>
                    <div className="small fw-bold" style={{ color: '#0E8A83' }}>
                      {b.booking_reference}
                    </div>
                    <div className="fw-semibold small">{b.tour_title}</div>
                    <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                      <MapPin size={12} className="me-1 d-inline" />
                      {b.destination_name} • Departure: {b.travel_date}
                    </div>
                  </div>
                </div>
                <div className="text-sm-end">
                  <span
                    className={`badge rounded-pill text-capitalize mb-1 ${
                      b.status === 'confirmed'
                        ? 'bg-success'
                        : b.status === 'cancelled'
                        ? 'bg-danger'
                        : 'bg-warning text-dark'
                    }`}
                  >
                    {b.status}
                  </span>
                  <div className="fw-bold small">₹{Number(b.total_amount).toLocaleString('en-IN')}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
