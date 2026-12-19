import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  CalendarRange,
  Compass,
  Globe2,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Users,
  X,
  ArrowLeft,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/admin/destinations', label: 'Destinations', icon: Globe2 },
    { to: '/admin/tours', label: 'Tour Packages', icon: Briefcase },
    { to: '/admin/bookings', label: 'Bookings', icon: CalendarRange },
    { to: '/admin/users', label: 'Users', icon: Users },
    { to: '/admin/inquiries', label: 'Inquiries', icon: MessageSquare },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const SidebarContent = () => (
    <div className="d-flex flex-column h-100 p-4 text-white" style={{ backgroundColor: '#102A43' }}>
      <Link to="/" className="d-flex align-items-center gap-2 text-white text-decoration-none mb-4">
        <span
          className="d-flex align-items-center justify-content-center rounded-circle"
          style={{ width: 38, height: 38, backgroundColor: '#0E8A83' }}
        >
          <Compass size={20} />
        </span>
        <div>
          <span className="font-display fw-bold fs-4 d-block lh-1">Wanderly</span>
          <span style={{ fontSize: '0.68rem', color: '#F2E8D5', letterSpacing: '0.08em' }}>
            ADMIN CONSOLE
          </span>
        </div>
      </Link>

      <div className="d-flex flex-column gap-1 flex-grow-1">
        {menuItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={() => setSidebarOpen(false)}
            className="d-flex align-items-center gap-3 px-3 py-2 rounded-3 small fw-medium"
            style={({ isActive }) => ({
              backgroundColor: isActive ? '#0E8A83' : 'transparent',
              color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.78)',
            })}
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </div>

      <div className="pt-3 border-top border-white border-opacity-10 d-flex flex-column gap-2">
        <Link
          to="/"
          className="btn btn-sm btn-outline-light rounded-3 d-flex align-items-center justify-content-center gap-2"
        >
          <ArrowLeft size={15} /> Back to Website
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="btn btn-sm rounded-3 text-white d-flex align-items-center justify-content-center gap-2"
          style={{ backgroundColor: 'rgba(242, 140, 107, 0.22)' }}
        >
          <LogOut size={15} /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="d-flex min-vh-100" style={{ backgroundColor: '#F5F7F8' }}>
      {/* Desktop Sidebar */}
      <aside className="d-none d-lg-block flex-shrink-0" style={{ width: '260px' }}>
        <div className="position-sticky top-0 vh-100">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-lg-none"
          style={{ zIndex: 1060, backgroundColor: 'rgba(16, 42, 67, 0.5)' }}
          onClick={() => setSidebarOpen(false)}
        >
          <div
            className="h-100 position-relative"
            style={{ width: '260px' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="btn btn-sm text-white position-absolute top-0 end-0 m-3"
              onClick={() => setSidebarOpen(false)}
            >
              <X size={20} />
            </button>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-grow-1 d-flex flex-column min-w-0">
        <header className="bg-white border-bottom px-4 py-3 d-flex align-items-center justify-content-between sticky-top">
          <div className="d-flex align-items-center gap-3">
            <button
              type="button"
              className="btn btn-sm border d-lg-none"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={20} />
            </button>
            <h5 className="mb-0 fw-bold font-sans" style={{ color: '#102A43' }}>
              Wanderly Management
            </h5>
          </div>

          <div className="d-flex align-items-center gap-3">
            <div className="text-end d-none sm:d-block d-sm-block">
              <div className="small fw-semibold" style={{ color: '#102A43' }}>
                {user?.full_name}
              </div>
              <div className="text-muted" style={{ fontSize: '0.72rem' }}>
                Administrator
              </div>
            </div>
            <img
              src={
                user?.avatar_url ||
                `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  user?.full_name || 'Admin'
                )}&background=102A43&color=fff`
              }
              alt="Admin"
              className="rounded-circle object-fit-cover"
              style={{ width: 40, height: 40 }}
            />
          </div>
        </header>

        <main className="p-4 flex-grow-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
