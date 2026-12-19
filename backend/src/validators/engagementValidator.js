const { body } = require('express-validator');

const contactValidator = [
  body('name').trim().notEmpty().withMessage('Your name is required').isLength({ max: 120 }),
  body('email').trim().isEmail().withMessage('Please enter a valid email address').normalizeEmail(),
  body('phone').optional({ nullable: true, checkFalsy: true }).trim().isLength({ max: 30 }),
  body('subject').trim().notEmpty().withMessage('Subject is required').isLength({ max: 200 }),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message cannot be empty')
    .isLength({ min: 10 })
    .withMessage('Please provide at least 10 characters in your message'),
];

const newsletterValidator = [
  body('email').trim().isEmail().withMessage('Please enter a valid email address').normalizeEmail(),
];

const reviewValidator = [
  body('tour_id').isInt({ min: 1 }).withMessage('Tour ID is required'),
  body('rating').isInt({ min: 1, max: 5 }).withMessage('Rating must be between 1 and 5'),
  body('title').trim().notEmpty().withMessage('Review title is required').isLength({ max: 160 }),
  body('comment')
    .trim()
    .notEmpty()
    .withMessage('Review comment is required')
    .isLength({ min: 8 })
    .withMessage('Review comment must be at least 8 characters'),
];

module.exports = {
  contactValidator,
  newsletterValidator,
  reviewValidator,
};
