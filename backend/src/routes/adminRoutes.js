const express = require('express');
const adminController = require('../controllers/adminController');
const bookingController = require('../controllers/bookingController');
const contactController = require('../controllers/contactController');
const newsletterController = require('../controllers/newsletterController');
const destinationController = require('../controllers/destinationController');
const tourController = require('../controllers/tourController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { updateBookingStatusValidator } = require('../validators/bookingValidator');

const router = express.Router();

router.use(protect, authorize('admin'));

router.get('/overview', adminController.getDashboardOverview);
router.get('/users', adminController.getAllUsers);
router.patch('/users/:id', adminController.updateUserAdmin);

router.get('/destinations', (req, res, next) => {
  req.query.all = 'true';
  return destinationController.getDestinations(req, res, next);
});

router.get('/tours', (req, res, next) => {
  req.query.all = 'true';
  return tourController.getTours(req, res, next);
});

router.get('/bookings', bookingController.getAllBookingsAdmin);
router.patch(
  '/bookings/:id/status',
  updateBookingStatusValidator,
  validateRequest,
  bookingController.updateBookingStatusAdmin
);

router.get('/inquiries', contactController.getAllContactsAdmin);
router.patch('/inquiries/:id', contactController.updateContactStatusAdmin);

router.get('/newsletter', newsletterController.getAllSubscribersAdmin);

module.exports = router;
