const { body } = require('express-validator');

const destinationValidator = [
  body('name').trim().notEmpty().withMessage('Destination name is required').isLength({ max: 120 }),
  body('country').trim().notEmpty().withMessage('Country is required').isLength({ max: 100 }),
  body('region').trim().notEmpty().withMessage('Region is required').isLength({ max: 100 }),
  body('short_description')
    .trim()
    .notEmpty()
    .withMessage('Short description is required')
    .isLength({ max: 320 }),
  body('description').trim().notEmpty().withMessage('Full description is required'),
  body('image_url').trim().notEmpty().withMessage('Image URL is required').isURL().withMessage('Valid image URL required'),
];

module.exports = {
  destinationValidator,
};
