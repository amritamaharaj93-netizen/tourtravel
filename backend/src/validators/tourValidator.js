const { body } = require('express-validator');

const CATEGORIES = [
  'Adventure Tours',
  'Honeymoon Packages',
  'Family Holidays',
  'Luxury Travel',
  'Cultural Tours',
  'Beach Vacations',
];

const tourValidator = [
  body('destination_id').isInt({ min: 1 }).withMessage('Valid destination is required'),
  body('title').trim().notEmpty().withMessage('Tour title is required').isLength({ max: 180 }),
  body('category').isIn(CATEGORIES).withMessage('Invalid tour category'),
  body('duration_days').isInt({ min: 1, max: 60 }).withMessage('Duration must be between 1 and 60 days'),
  body('price_per_person').isFloat({ min: 1 }).withMessage('Price per person must be greater than 0'),
  body('discount_price')
    .optional({ nullable: true, checkFalsy: true })
    .isFloat({ min: 1 })
    .withMessage('Discount price must be a positive number'),
  body('short_description')
    .trim()
    .notEmpty()
    .withMessage('Short description is required')
    .isLength({ max: 340 }),
  body('overview').trim().notEmpty().withMessage('Tour overview is required'),
  body('image_url').trim().notEmpty().withMessage('Image URL is required').isURL().withMessage('Valid image URL required'),
];

module.exports = {
  tourValidator,
  CATEGORIES,
};
