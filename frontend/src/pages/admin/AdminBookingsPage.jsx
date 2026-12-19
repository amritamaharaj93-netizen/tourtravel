import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';
import Loader from '../../components/common/Loader';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function AdminBookingsPage() {
  useDocumentTitle('Manage Bookings');
  const { showSuccess, showError } = useToast();

  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    try {
      const data = await adminService.getBookings({ search, status: statusFilter });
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
  }, [statusFilter]);

  const handleStatusChange = async (id, status) => {
    try {
      const paymentStatus = status === 'cancelled' ? 'refunded' : 'paid';
      const res = await adminService.updateBookingStatus(id, { status, payment_status: paymentStatus });
      showSuccess(res.message);
      await loadBookings();
    } catch (err) {
      showError(err.message);
    }
  };

  const filtered = bookings.filter((b) => {
    if (!search.trim()) return true;
    const term = search.toLowerCase();
    return (
      b.booking_reference.toLowerCase().includes(term) ||
      b.user_name.toLowerCase().includes(term) ||
      b.user_email.toLowerCase().includes(term) ||
      b.tour_title.toLowerCase().includes(term)
    );
  });

  if (loading) return <Loader text="Loading bookings..." />;

  return (
    <div className="d-flex flex-column gap-4">
      <div>
        <h3 className="fw-bold mb-1">Manage Bookings</h3>
        <p className="small text-muted mb-0">Review reservations, traveler counts, and status updates.</p>
      </div>

      <div className="bg-white rounded-4 p-4 border shadow-sm">
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <div className="input-group">
              <span className="input-group-text bg-light border-0">
                <Search size={16} style={{ color: '#0E8A83' }} />
              </span>
              <input
                type="text"
                className="form-control bg-light border-0"
                placeholder="Search reference, traveler, or tour..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-4">
            <select
              className="form-select bg-light border-0"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table align-middle small mb-0">
            <thead className="table-light">
              <tr>
                <th>Reference</th>
                <th>Customer</th>
                <th>Tour Package</th>
                <th>Date &amp; Guests</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id}>
                  <td className="fw-semibold" style={{ color: '#0E8A83' }}>
                    {b.booking_reference}
                  </td>
                  <td>
                    <div className="fw-semibold">{b.user_name}</div>
                    <div className="text-muted" style={{ fontSize: '0.74rem' }}>
                      {b.contact_email}
                    </div>
                  </td>
                  <td>
                    <div className="fw-medium">{b.tour_title}</div>
                    <div className="text-muted" style={{ fontSize: '0.74rem' }}>
                      {b.destination_name}
                    </div>
                  </td>
                  <td>
                    <div>{b.travel_date}</div>
                    <div className="text-muted">{b.num_travelers} traveler(s)</div>
                  </td>
                  <td className="fw-bold">₹{Number(b.total_amount).toLocaleString('en-IN')}</td>
                  <td>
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
                  </td>
                  <td>
                    <select
                      className="form-select form-select-sm"
                      style={{ minWidth: 130 }}
                      value={b.status}
                      onChange={(e) => handleStatusChange(b.id, e.target.value)}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center text-muted py-4">
                    No bookings found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
