const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const BookingModel = require('../models/bookingModel');

const createBooking = asyncHandler(async (req, res) => {
  const {
    tour_id,
    travel_date,
    num_travelers,
    special_requests,
    contact_phone,
    contact_email,
    travelers,
  } = req.body;

  const selectedDate = new Date(travel_date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (selectedDate < today) {
    throw new AppError('Travel date cannot be in the past.', 422);
  }

  const booking = await BookingModel.createWithTravelers({
    userId: req.user.id,
    tourId: Number(tour_id),
    travelDate: travel_date,
    numTravelers: Number(num_travelers),
    specialRequests: special_requests,
    contactPhone: contact_phone,
    contactEmail: contact_email,
    travelers: travelers || [],
  });

  res.status(201).json({
    success: true,
    message: `Booking confirmed! Reference: ${booking.booking_reference}`,
    data: booking,
  });
});

const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await BookingModel.findByUserId(req.user.id);
  res.json({
    success: true,
    count: bookings.length,
    data: bookings,
  });
});

const getBookingById = asyncHandler(async (req, res) => {
  const booking = await BookingModel.findById(req.params.id);
  if (!booking) {
    throw new AppError('Booking not found.', 404);
  }

  if (booking.user_id !== req.user.id && req.user.role !== 'admin') {
    throw new AppError('You do not have permission to view this booking.', 403);
  }

  res.json({
    success: true,
    data: booking,
  });
});

const cancelMyBooking = asyncHandler(async (req, res) => {
  const booking = await BookingModel.findById(req.params.id);
  if (!booking) {
    throw new AppError('Booking not found.', 404);
  }

  if (booking.user_id !== req.user.id && req.user.role !== 'admin') {
    throw new AppError('You do not have permission to cancel this booking.', 403);
  }

  if (booking.status === 'cancelled') {
    throw new AppError('Booking is already cancelled.', 400);
  }

  if (booking.status === 'completed') {
    throw new AppError('Completed bookings cannot be cancelled.', 400);
  }

  const updated = await BookingModel.updateStatus(booking.id, 'cancelled', 'refunded');
  res.json({
    success: true,
    message: 'Booking has been cancelled and marked for refund.',
    data: updated,
  });
});

const getAllBookingsAdmin = asyncHandler(async (req, res) => {
  const { status = '', search = '' } = req.query;
  const bookings = await BookingModel.findAllAdmin({ status, search });

  res.json({
    success: true,
    count: bookings.length,
    data: bookings,
  });
});

const updateBookingStatusAdmin = asyncHandler(async (req, res) => {
  const booking = await BookingModel.findById(req.params.id);
  if (!booking) {
    throw new AppError('Booking not found.', 404);
  }

  const { status, payment_status } = req.body;
  const updated = await BookingModel.updateStatus(booking.id, status, payment_status || null);

  res.json({
    success: true,
    message: `Booking ${booking.booking_reference} updated to ${status}.`,
    data: updated,
  });
});

module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelMyBooking,
  getAllBookingsAdmin,
  updateBookingStatusAdmin,
};
