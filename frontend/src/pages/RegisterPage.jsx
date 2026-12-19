import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function RegisterPage() {
  useDocumentTitle('Create Account');
  const { register } = useAuth();
  const { showSuccess, showError } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    country: '',
    password: '',
    confirmPassword: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      showError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      await register({
        full_name: form.full_name,
        email: form.email,
        phone: form.phone,
        country: form.country,
        password: form.password,
      });
      showSuccess('Account created! Welcome to Wanderly.');
      navigate('/dashboard', { replace: true });
    } catch (err) {
      showError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section-padding" style={{ backgroundColor: '#F5F7F8', minHeight: '82vh' }}>
      <div className="container py-3">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="bg-white rounded-4 shadow-lg border p-4 p-md-5">
              <div className="text-center mb-4">
                <span className="eyebrow-badge mb-2">Join Wanderly</span>
                <h2 className="fw-bold mb-1">Create Your Traveler Account</h2>
                <p className="small text-muted mb-0">
                  Book curated tours, manage itineraries, and unlock member benefits.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label small fw-semibold">Full Name *</label>
                    <input
                      type="text"
                      required
                      minLength={2}
                      className="form-control"
                      placeholder="Sophia Bennett"
                      value={form.full_name}
                      onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Email Address *</label>
                    <input
                      type="email"
                      required
                      className="form-control"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Phone Number</label>
                    <input
                      type="tel"
                      className="form-control"
                      placeholder="+1 (555) 234-5678"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label small fw-semibold">Country</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="United States"
                      value={form.country}
                      onChange={(e) => setForm({ ...form, country: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Password *</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      className="form-control"
                      placeholder="Minimum 6 characters"
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label small fw-semibold">Confirm Password *</label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      className="form-control"
                      placeholder="Re-enter password"
                      value={form.confirmPassword}
                      onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-wanderly-accent w-100 py-2 mt-4 d-flex align-items-center justify-content-center gap-2"
                >
                  <UserPlus size={17} />
                  {submitting ? 'Creating Account...' : 'Create Account'}
                </button>
              </form>

              <p className="text-center small text-muted mt-4 mb-0">
                Already have an account?{' '}
                <Link to="/login" className="fw-semibold" style={{ color: '#0E8A83' }}>
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
