import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';
import Loader from '../../components/common/Loader';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function AdminInquiriesPage() {
  useDocumentTitle('Customer Inquiries');
  const { showSuccess, showError } = useToast();

  const [inquiries, setInquiries] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const loadInquiries = async () => {
    try {
      const data = await adminService.getInquiries({ status: statusFilter });
      setInquiries(data);
    } catch (err) {
      showError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInquiries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleStatusUpdate = async (id, status) => {
    try {
      const res = await adminService.updateInquiry(id, { status });
      showSuccess(res.message);
      await loadInquiries();
    } catch (err) {
      showError(err.message);
    }
  };

  const filtered = inquiries.filter(
    (inq) =>
      inq.name.toLowerCase().includes(search.toLowerCase()) ||
      inq.email.toLowerCase().includes(search.toLowerCase()) ||
      inq.subject.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader text="Loading customer inquiries..." />;

  return (
    <div className="d-flex flex-column gap-4">
      <div>
        <h3 className="fw-bold mb-1">Customer Inquiries</h3>
        <p className="small text-muted mb-0">Respond to custom trip requests and support messages.</p>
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
                placeholder="Search by name, email, or subject..."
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
              <option value="">All Inquiries</option>
              <option value="new">New</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>

        <div className="d-flex flex-column gap-3">
          {filtered.map((inq) => (
            <div key={inq.id} className="p-4 rounded-4 border" style={{ backgroundColor: '#F5F7F8' }}>
              <div className="d-flex flex-wrap align-items-start justify-content-between gap-2 mb-2">
                <div>
                  <h6 className="fw-bold font-sans mb-0">{inq.subject}</h6>
                  <small className="text-muted">
                    From <strong>{inq.name}</strong> ({inq.email}
                    {inq.phone ? ` • ${inq.phone}` : ''})
                  </small>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <select
                    className="form-select form-select-sm"
                    value={inq.status}
                    onChange={(e) => handleStatusUpdate(inq.id, e.target.value)}
                  >
                    <option value="new">New</option>
                    <option value="in_progress">In Progress</option>
                    <option value="resolved">Resolved</option>
                  </select>
                </div>
              </div>
              <p className="small mb-0 text-dark">{inq.message}</p>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center text-muted py-4 small">No inquiries found.</div>
          )}
        </div>
      </div>
    </div>
  );
}
