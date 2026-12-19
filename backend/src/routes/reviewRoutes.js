const express = require('express');
const reviewController = require('../controllers/reviewController');
const { protect } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { reviewValidator } = require('../validators/engagementValidator');

const router = express.Router();

router.get('/featured', reviewController.getFeaturedReviews);
router.get('/tour/:tourId', reviewController.getTourReviews);
router.post('/', protect, reviewValidator, validateRequest, reviewController.createReview);

module.exports = router;
