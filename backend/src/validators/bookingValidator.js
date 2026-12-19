const { body } = require('express-validator');

const createBookingValidator = [
  body('tour_id').isInt({ min: 1 }).withMessage('Valid tour package is required'),
  body('travel_date')
    .notEmpty()
    .withMessage('Travel date is required')
    .isISO8601()
    .withMessage('Travel date must be a valid date (YYYY-MM-DD)'),
  body('num_travelers').isInt({ min: 1, max: 20 }).withMessage('Travelers must be between 1 and 20'),
  body('contact_phone').trim().notEmpty().withMessage('Contact phone number is required'),
  body('contact_email').trim().isEmail().withMessage('Valid contact email is required').normalizeEmail(),
  body('travelers').optional().isArray(),
  body('travelers.*.full_name').optional().trim().notEmpty().withMessage('Traveler full name is required'),
  body('travelers.*.age').optional().isInt({ min: 0, max: 120 }).withMessage('Traveler age must be valid'),
];

const updateBookingStatusValidator = [
  body('status')
    .isIn(['pending', 'confirmed', 'cancelled', 'completed'])
    .withMessage('Invalid booking status'),
  body('payment_status')
    .optional()
    .isIn(['unpaid', 'paid', 'refunded'])
    .withMessage('Invalid payment status'),
];

module.exports = {
  createBookingValidator,
  updateBookingStatusValidator,
};
