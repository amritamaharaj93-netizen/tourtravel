import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function LoginPage() {
  useDocumentTitle('Login');
  const { login } = useAuth();
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from?.pathname
    ? `${location.state.from.pathname}${location.state.from.search || ''}`
    : null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const user = await login(form);
      showSuccess(`Welcome back, ${user.full_name}!`);
      if (from) {
        navigate(from, { replace: true });
      } else {
        navigate(user.role === 'admin' ? '/admin' : '/dashboard', { replace: true });
      }
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section-padding" style={{ backgroundColor: '#F5F7F8', minHeight: '80vh' }}>
      <div className="container py-4">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">
            <div className="bg-white rounded-4 shadow-lg border p-4 p-md-5">
              <div className="text-center mb-4">
                <span className="eyebrow-badge mb-2">Welcome Back</span>
                <h2 className="fw-bold mb-1">Sign In to Wanderly</h2>
                <p className="small text-muted mb-0">
                  Access your itineraries, bookings, and saved preferences.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label small fw-semibold">Email Address</label>
                  <input
                    type="email"
                    required
                    className="form-control py-2"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div className="mb-4">
                  <label className="form-label small fw-semibold">Password</label>
                  <input
                    type="password"
                    required
                    className="form-control py-2"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-wanderly-primary w-100 py-2 d-flex align-items-center justify-content-center gap-2 mb-3"
                >
                  <LogIn size={17} />
                  {submitting ? 'Signing In...' : 'Sign In'}
                </button>
              </form>

              <div className="p-3 rounded-3 small mb-3" style={{ backgroundColor: '#F2E8D5' }}>
                <div className="fw-semibold mb-1" style={{ color: '#102A43' }}>
                  Demo Accounts (Seeded):
                </div>
                <div>Traveler: traveler@wanderly.com / Travel@1234</div>
                <div>Admin: admin@wanderly.com / Admin@1234</div>
              </div>

              <p className="text-center small text-muted mb-0">
                New to Wanderly?{' '}
                <Link to="/register" className="fw-semibold" style={{ color: '#0E8A83' }}>
                  Create an Account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
