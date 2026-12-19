const express = require('express');
const bookingController = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const {
  createBookingValidator,
  updateBookingStatusValidator,
} = require('../validators/bookingValidator');

const router = express.Router();

router.use(protect);

router.post('/', createBookingValidator, validateRequest, bookingController.createBooking);
router.get('/my', bookingController.getMyBookings);
router.get('/:id', bookingController.getBookingById);
router.patch('/:id/cancel', bookingController.cancelMyBooking);

// Admin booking status update
router.patch(
  '/:id/status',
  authorize('admin'),
  updateBookingStatusValidator,
  validateRequest,
  bookingController.updateBookingStatusAdmin
);

module.exports = router;
