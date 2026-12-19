import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, CalendarRange, Globe2, IndianRupee, MessageSquare, Users } from 'lucide-react';
import { adminService } from '../../services/adminService';
import Loader from '../../components/common/Loader';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function AdminOverviewPage() {
  useDocumentTitle('Admin Overview');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminService
      .getOverview()
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader text="Loading analytics overview..." />;
  if (!data) return <div className="alert alert-danger">Unable to load dashboard stats.</div>;

  const { stats, recent_bookings } = data;

  const cards = [
    {
      label: 'Total Revenue',
      value: `₹${Number(stats.total_revenue).toLocaleString('en-IN')}`,
      icon: IndianRupee,
      color: '#0E8A83',
      sub: `${stats.confirmed_bookings} confirmed bookings`,
    },
    {
      label: 'Total Bookings',
      value: stats.total_bookings,
      icon: CalendarRange,
      color: '#102A43',
      sub: `${stats.pending_bookings} pending • ${stats.cancelled_bookings} cancelled`,
    },
    {
      label: 'Registered Users',
      value: stats.total_users,
      icon: Users,
      color: '#F28C6B',
      sub: 'Travelers & admins',
    },
    {
      label: 'Destinations',
      value: stats.total_destinations,
      icon: Globe2,
      color: '#0E8A83',
      sub: 'Active worldwide locations',
    },
    {
      label: 'Tour Packages',
      value: stats.total_tours,
      icon: Briefcase,
      color: '#102A43',
      sub: 'Published itineraries',
    },
    {
      label: 'Open Inquiries',
      value: stats.open_inquiries,
      icon: MessageSquare,
      color: '#F28C6B',
      sub: 'Awaiting concierge reply',
    },
  ];

  return (
    <div className="d-flex flex-column gap-4">
      <div>
        <h3 className="fw-bold mb-1">Dashboard Overview</h3>
        <p className="small text-muted mb-0">Real-time performance across Wanderly operations.</p>
      </div>

      <div className="row g-3">
        {cards.map(({ label, value, icon: Icon, color, sub }) => (
          <div key={label} className="col-sm-6 col-xl-4">
            <div className="bg-white rounded-4 p-4 border shadow-sm h-100">
              <div className="d-flex align-items-center justify-content-between mb-3">
                <span className="small fw-medium text-muted">{label}</span>
                <span
                  className="rounded-3 d-flex align-items-center justify-content-center text-white"
                  style={{ width: 38, height: 38, backgroundColor: color }}
                >
                  <Icon size={18} />
                </span>
              </div>
              <div className="fs-3 fw-bold mb-1" style={{ color: '#102A43' }}>
                {value}
              </div>
              <div className="small text-muted">{sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-4 p-4 border shadow-sm">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h5 className="fw-bold font-sans mb-0">Recent Bookings</h5>
          <Link to="/admin/bookings" className="btn btn-sm btn-wanderly-primary">
            Manage Bookings
          </Link>
        </div>

        <div className="table-responsive">
          <table className="table align-middle small mb-0">
            <thead className="table-light">
              <tr>
                <th>Reference</th>
                <th>Traveler</th>
                <th>Tour Package</th>
                <th>Travel Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recent_bookings.map((b) => (
                <tr key={b.id}>
                  <td className="fw-semibold" style={{ color: '#0E8A83' }}>
                    {b.booking_reference}
                  </td>
                  <td>
                    <div className="fw-medium">{b.user_name}</div>
                    <div className="text-muted" style={{ fontSize: '0.74rem' }}>
                      {b.user_email}
                    </div>
                  </td>
                  <td>{b.tour_title}</td>
                  <td>{b.travel_date}</td>
                  <td className="fw-semibold">₹{Number(b.total_amount).toLocaleString('en-IN')}</td>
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
                </tr>
              ))}
              {recent_bookings.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-4">
                    No bookings recorded yet.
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
