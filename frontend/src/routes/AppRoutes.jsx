import { Route, Routes } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import AdminLayout from '../layouts/AdminLayout';
import { AdminRoute, ProtectedRoute } from '../components/common/RouteGuards';

import HomePage from '../pages/HomePage';
import AboutPage from '../pages/AboutPage';
import DestinationsPage from '../pages/DestinationsPage';
import DestinationDetailsPage from '../pages/DestinationDetailsPage';
import ToursPage from '../pages/ToursPage';
import TourDetailsPage from '../pages/TourDetailsPage';
import BookingPage from '../pages/BookingPage';
import ContactPage from '../pages/ContactPage';
import BlogPage from '../pages/BlogPage';
import BlogDetailsPage from '../pages/BlogDetailsPage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import UserDashboardPage from '../pages/UserDashboardPage';
import MyBookingsPage from '../pages/MyBookingsPage';
import ProfilePage from '../pages/ProfilePage';
import NotFoundPage from '../pages/NotFoundPage';

import AdminOverviewPage from '../pages/admin/AdminOverviewPage';
import AdminDestinationsPage from '../pages/admin/AdminDestinationsPage';
import AdminToursPage from '../pages/admin/AdminToursPage';
import AdminBookingsPage from '../pages/admin/AdminBookingsPage';
import AdminUsersPage from '../pages/admin/AdminUsersPage';
import AdminInquiriesPage from '../pages/admin/AdminInquiriesPage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public & Booking Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/destinations" element={<DestinationsPage />} />
        <Route path="/destinations/:idOrSlug" element={<DestinationDetailsPage />} />
        <Route path="/tours" element={<ToursPage />} />
        <Route path="/tours/:idOrSlug" element={<TourDetailsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:idOrSlug" element={<BlogDetailsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/book/:tourSlug"
          element={
            <ProtectedRoute>
              <BookingPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Traveler Dashboard Routes */}
      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<UserDashboardPage />} />
        <Route path="/my-bookings" element={<MyBookingsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Route>

      {/* Admin Dashboard Routes */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route index element={<AdminOverviewPage />} />
        <Route path="destinations" element={<AdminDestinationsPage />} />
        <Route path="tours" element={<AdminToursPage />} />
        <Route path="bookings" element={<AdminBookingsPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="inquiries" element={<AdminInquiriesPage />} />
      </Route>
    </Routes>
  );
}
