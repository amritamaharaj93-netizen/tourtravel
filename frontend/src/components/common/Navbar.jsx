import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Compass, Menu, X, User, ShieldCheck, LogOut, CalendarCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/destinations', label: 'Destinations' },
    { to: '/tours', label: 'Tours' },
    { to: '/about', label: 'About Us' },
    { to: '/blog', label: 'Blog' },
    { to: '/contact', label: 'Contact' },
  ];

  return (
    <header
      className="sticky-top bg-white border-bottom"
      style={{
        borderColor: 'rgba(16, 42, 67, 0.08)',
        backdropFilter: 'blur(12px)',
        backgroundColor: 'rgba(255, 255, 255, 0.96)',
        zIndex: 1030,
      }}
    >
      <nav className="container py-3">
        <div className="d-flex align-items-center justify-content-between">
          <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none">
            <span
              className="d-flex align-items-center justify-content-center rounded-circle text-white"
              style={{ width: 42, height: 42, background: 'linear-gradient(135deg, #102A43, #0E8A83)' }}
            >
              <Compass size={22} />
            </span>
            <div>
              <span className="font-display fw-bold fs-4 d-block lh-1" style={{ color: '#102A43' }}>
                Wanderly
              </span>
              <span
                className="d-none d-sm-block"
                style={{ fontSize: '0.68rem', color: '#0E8A83', letterSpacing: '0.06em' }}
              >
                DISCOVER THE WORLD
              </span>
            </div>
          </Link>

          <div className="d-none d-lg-flex align-items-center gap-4">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `nav-link-wanderly ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="d-none d-lg-flex align-items-center gap-2">
            {!isAuthenticated ? (
              <>
                <Link
                  to="/login"
                  className="btn btn-sm fw-medium px-3 py-2"
                  style={{ color: '#102A43' }}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="btn btn-sm fw-medium px-3 py-2 border rounded-pill"
                  style={{ color: '#102A43', borderColor: 'rgba(16,42,67,0.2)' }}
                >
                  Register
                </Link>
              </>
            ) : (
              <div className="dropdown">
                <button
                  className="btn btn-sm dropdown-toggle d-flex align-items-center gap-2 border rounded-pill px-3 py-2 bg-white"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{ color: '#102A43', borderColor: 'rgba(16,42,67,0.16)' }}
                >
                  <User size={16} style={{ color: '#0E8A83' }} />
                  <span className="fw-medium">{user?.full_name?.split(' ')[0]}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 rounded-4 p-2 mt-2">
                  <li>
                    <Link className="dropdown-item rounded-3 py-2 d-flex align-items-center gap-2" to="/dashboard">
                      <User size={16} /> Dashboard
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item rounded-3 py-2 d-flex align-items-center gap-2" to="/my-bookings">
                      <CalendarCheck size={16} /> My Bookings
                    </Link>
                  </li>
                  {isAdmin && (
                    <li>
                      <Link
                        className="dropdown-item rounded-3 py-2 d-flex align-items-center gap-2 fw-semibold"
                        style={{ color: '#0E8A83' }}
                        to="/admin"
                      >
                        <ShieldCheck size={16} /> Admin Panel
                      </Link>
                    </li>
                  )}
                  <li>
                    <hr className="dropdown-divider my-1" />
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="dropdown-item rounded-3 py-2 d-flex align-items-center gap-2 text-danger"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            )}

            <Link to="/tours" className="btn btn-wanderly-accent btn-sm px-4 py-2 ms-1">
              Book Now
            </Link>
          </div>

          <button
            type="button"
            className="btn d-lg-none p-2 border rounded-3"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            style={{ color: '#102A43' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="d-lg-none pt-3 pb-2 border-top mt-3 animate-fade-up">
            <div className="d-flex flex-column gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-3 fw-medium"
                  style={({ isActive }) => ({
                    backgroundColor: isActive ? '#0E8A83' : 'transparent',
                    color: isActive ? '#FFFFFF' : '#102A43',
                  })}
                >
                  {item.label}
                </NavLink>
              ))}
              <hr className="my-2" />
              {!isAuthenticated ? (
                <div className="d-flex gap-2 px-1">
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="btn btn-outline-secondary rounded-pill flex-grow-1"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileOpen(false)}
                    className="btn btn-wanderly-primary flex-grow-1"
                  >
                    Register
                  </Link>
                </div>
              ) : (
                <div className="d-flex flex-column gap-2 px-1">
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="btn btn-light text-start rounded-3"
                  >
                    My Dashboard
                  </Link>
                  <Link
                    to="/my-bookings"
                    onClick={() => setMobileOpen(false)}
                    className="btn btn-light text-start rounded-3"
                  >
                    My Bookings
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileOpen(false)}
                      className="btn text-start rounded-3 text-white"
                      style={{ backgroundColor: '#0E8A83' }}
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="btn btn-outline-danger rounded-3 text-start"
                  >
                    Logout
                  </button>
                </div>
              )}
              <Link
                to="/tours"
                onClick={() => setMobileOpen(false)}
                className="btn btn-wanderly-accent mt-2"
              >
                Book Now
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
