import { NavLink, Outlet } from 'react-router-dom';
import { CalendarCheck, Compass, LayoutDashboard, User } from 'lucide-react';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout() {
  const { user } = useAuth();

  const links = [
    { to: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/my-bookings', label: 'My Bookings', icon: CalendarCheck },
    { to: '/profile', label: 'Profile Settings', icon: User },
    { to: '/tours', label: 'Browse Tours', icon: Compass },
  ];

  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <div className="container py-5 flex-grow-1">
        <div className="row g-4">
          <aside className="col-lg-3">
            <div className="bg-white rounded-4 shadow-sm p-4 border">
              <div className="d-flex align-items-center gap-3 pb-3 mb-3 border-bottom">
                <img
                  src={
                    user?.avatar_url ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      user?.full_name || 'Traveler'
                    )}&background=0E8A83&color=fff`
                  }
                  alt={user?.full_name}
                  className="rounded-circle object-fit-cover"
                  style={{ width: 52, height: 52 }}
                />
                <div className="overflow-hidden">
                  <h6 className="mb-0 fw-bold text-truncate font-sans">{user?.full_name}</h6>
                  <small className="text-muted d-block text-truncate">{user?.email}</small>
                </div>
              </div>

              <div className="d-flex flex-column gap-1">
                {links.map(({ to, label, icon: Icon, end }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={end}
                    className="d-flex align-items-center gap-2 px-3 py-2 rounded-3 fw-medium small"
                    style={({ isActive }) => ({
                      backgroundColor: isActive ? '#102A43' : 'transparent',
                      color: isActive ? '#FFFFFF' : '#243B53',
                    })}
                  >
                    <Icon size={17} />
                    {label}
                  </NavLink>
                ))}
              </div>
            </div>
          </aside>

          <main className="col-lg-9">
            <Outlet />
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
