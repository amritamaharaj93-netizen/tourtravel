import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { adminService } from '../../services/adminService';
import { useToast } from '../../context/ToastContext';
import Loader from '../../components/common/Loader';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export default function AdminUsersPage() {
  useDocumentTitle('Manage Users');
  const { showSuccess, showError } = useToast();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    try {
      const data = await adminService.getUsers({ role: roleFilter });
      setUsers(data);
    } catch (err) {
      showError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roleFilter]);

  const handleToggleActive = async (user) => {
    try {
      const res = await adminService.updateUser(user.id, { is_active: user.is_active ? 0 : 1 });
      showSuccess(res.message);
      await loadUsers();
    } catch (err) {
      showError(err.message);
    }
  };

  const handleRoleChange = async (user, role) => {
    try {
      const res = await adminService.updateUser(user.id, { role });
      showSuccess(res.message);
      await loadUsers();
    } catch (err) {
      showError(err.message);
    }
  };

  const filtered = users.filter(
    (u) =>
      u.full_name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader text="Loading users..." />;

  return (
    <div className="d-flex flex-column gap-4">
      <div>
        <h3 className="fw-bold mb-1">Manage Users</h3>
        <p className="small text-muted mb-0">View registered travelers, roles, and account statuses.</p>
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
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="col-md-4">
            <select
              className="form-select bg-light border-0"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="">All Roles</option>
              <option value="user">Travelers</option>
              <option value="admin">Admins</option>
            </select>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table align-middle small mb-0">
            <thead className="table-light">
              <tr>
                <th>User</th>
                <th>Country / Phone</th>
                <th>Bookings</th>
                <th>Role</th>
                <th>Status</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div className="fw-semibold">{u.full_name}</div>
                    <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                      {u.email}
                    </div>
                  </td>
                  <td>
                    <div>{u.country || '—'}</div>
                    <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                      {u.phone || '—'}
                    </div>
                  </td>
                  <td>{u.bookings_count || 0}</td>
                  <td>
                    <select
                      className="form-select form-select-sm"
                      style={{ width: 110 }}
                      value={u.role}
                      onChange={(e) => handleRoleChange(u, e.target.value)}
                    >
                      <option value="user">User</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td>
                    <span className={`badge rounded-pill ${u.is_active ? 'bg-success' : 'bg-danger'}`}>
                      {u.is_active ? 'Active' : 'Suspended'}
                    </span>
                  </td>
                  <td className="text-end">
                    <button
                      type="button"
                      onClick={() => handleToggleActive(u)}
                      className={`btn btn-sm rounded-pill px-3 ${
                        u.is_active ? 'btn-outline-danger' : 'btn-outline-success'
                      }`}
                    >
                      {u.is_active ? 'Deactivate' : 'Activate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
