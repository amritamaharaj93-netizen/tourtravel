const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const UserModel = require('../models/userModel');
const DestinationModel = require('../models/destinationModel');
const TourModel = require('../models/tourModel');
const BookingModel = require('../models/bookingModel');
const ContactModel = require('../models/contactModel');

const getDashboardOverview = asyncHandler(async (req, res) => {
  const [totalUsers, totalDestinations, totalTours, bookingStats, allBookings, inquiries] =
    await Promise.all([
      UserModel.countTotal(),
      DestinationModel.countTotal(),
      TourModel.countTotal(),
      BookingModel.getStatsSummary(),
      BookingModel.findAllAdmin(),
      ContactModel.findAll(),
    ]);

  res.json({
    success: true,
    data: {
      stats: {
        total_users: totalUsers,
        total_destinations: totalDestinations,
        total_tours: totalTours,
        total_bookings: bookingStats.total_bookings,
        total_revenue: bookingStats.total_revenue,
        confirmed_bookings: bookingStats.confirmed_bookings,
        pending_bookings: bookingStats.pending_bookings,
        cancelled_bookings: bookingStats.cancelled_bookings,
        open_inquiries: inquiries.filter((i) => i.status !== 'resolved').length,
      },
      recent_bookings: allBookings.slice(0, 6),
    },
  });
});

const getAllUsers = asyncHandler(async (req, res) => {
  const { search = '', role = '' } = req.query;
  const users = await UserModel.listAll({ search, role });
  res.json({
    success: true,
    count: users.length,
    data: users,
  });
});

const updateUserAdmin = asyncHandler(async (req, res) => {
  const targetId = Number(req.params.id);
  const { role, is_active } = req.body;

  if (targetId === req.user.id && is_active === 0) {
    throw new AppError('You cannot deactivate your own admin account.', 400);
  }
  if (role && !['user', 'admin'].includes(role)) {
    throw new AppError('Invalid role value.', 422);
  }

  const updated = await UserModel.adminUpdate(targetId, { role, is_active });
  if (!updated) {
    throw new AppError('User not found.', 404);
  }

  res.json({
    success: true,
    message: 'User updated successfully.',
    data: updated,
  });
});

module.exports = {
  getDashboardOverview,
  getAllUsers,
  updateUserAdmin,
};
