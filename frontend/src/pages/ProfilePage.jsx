import { useState } from 'react';
import { Lock, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { authService } from '../services/authService';
import { useToast } from '../context/ToastContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function ProfilePage() {
  useDocumentTitle('Profile Settings');
  const { user, refreshUser } = useAuth();
  const { showSuccess, showError } = useToast();

  const [profile, setProfile] = useState({
    full_name: user?.full_name || '',
    phone: user?.phone || '',
    country: user?.country || '',
    avatar_url: user?.avatar_url || '',
  });
  const [savingProfile, setSavingProfile] = useState(false);

  const [passwords, setPasswords] = useState({
    current_password: '',
    new_password: '',
    confirm_password: '',
  });
  const [savingPass, setSavingPass] = useState(false);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSavingProfile(true);
    try {
      const updated = await authService.updateProfile(profile);
      refreshUser(updated);
      showSuccess('Profile details updated.');
    } catch (err) {
      showError(err.message);
    } finally {
      setSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwords.new_password !== passwords.confirm_password) {
      showError('New passwords do not match.');
      return;
    }
    setSavingPass(true);
    try {
      const res = await authService.changePassword({
        current_password: passwords.current_password,
        new_password: passwords.new_password,
      });
      showSuccess(res.message);
      setPasswords({ current_password: '', new_password: '', confirm_password: '' });
    } catch (err) {
      showError(err.message);
    } finally {
      setSavingPass(false);
    }
  };

  return (
    <div className="d-flex flex-column gap-4">
      <div className="bg-white rounded-4 p-4 p-md-5 border shadow-sm">
        <h3 className="fw-bold mb-1">Personal Information</h3>
        <p className="small text-muted mb-4">Keep your contact details up to date for seamless trips.</p>

        <form onSubmit={handleProfileSubmit}>
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label small fw-semibold">Full Name</label>
              <input
                type="text"
                required
                className="form-control"
                value={profile.full_name}
                onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-semibold">Email Address</label>
              <input type="email" disabled className="form-control bg-light" value={user?.email || ''} />
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-semibold">Phone</label>
              <input
                type="text"
                className="form-control"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-semibold">Country</label>
              <input
                type="text"
                className="form-control"
                value={profile.country}
                onChange={(e) => setProfile({ ...profile, country: e.target.value })}
              />
            </div>
            <div className="col-12">
              <label className="form-label small fw-semibold">Avatar Image URL (Optional)</label>
              <input
                type="url"
                className="form-control"
                placeholder="https://..."
                value={profile.avatar_url}
                onChange={(e) => setProfile({ ...profile, avatar_url: e.target.value })}
              />
            </div>
            <div className="col-12">
              <button
                type="submit"
                disabled={savingProfile}
                className="btn btn-wanderly-primary btn-sm px-4 d-inline-flex align-items-center gap-2"
              >
                <Save size={15} />
                {savingProfile ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-4 p-4 p-md-5 border shadow-sm">
        <h4 className="fw-bold mb-1">Security &amp; Password</h4>
        <p className="small text-muted mb-4">Update your account password regularly.</p>

        <form onSubmit={handlePasswordSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label small fw-semibold">Current Password</label>
              <input
                type="password"
                required
                className="form-control"
                value={passwords.current_password}
                onChange={(e) =>
                  setPasswords({ ...passwords, current_password: e.target.value })
                }
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small fw-semibold">New Password</label>
              <input
                type="password"
                required
                minLength={6}
                className="form-control"
                value={passwords.new_password}
                onChange={(e) => setPasswords({ ...passwords, new_password: e.target.value })}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label small fw-semibold">Confirm New Password</label>
              <input
                type="password"
                required
                minLength={6}
                className="form-control"
                value={passwords.confirm_password}
                onChange={(e) =>
                  setPasswords({ ...passwords, confirm_password: e.target.value })
                }
              />
            </div>
            <div className="col-12">
              <button
                type="submit"
                disabled={savingPass}
                className="btn btn-wanderly-teal btn-sm px-4 d-inline-flex align-items-center gap-2"
              >
                <Lock size={15} />
                {savingPass ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
