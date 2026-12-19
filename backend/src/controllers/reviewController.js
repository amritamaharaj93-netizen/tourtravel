const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const ReviewModel = require('../models/reviewModel');
const TourModel = require('../models/tourModel');

const getFeaturedReviews = asyncHandler(async (req, res) => {
  const reviews = await ReviewModel.findFeatured(req.query.limit || 6);
  res.json({
    success: true,
    count: reviews.length,
    data: reviews,
  });
});

const getTourReviews = asyncHandler(async (req, res) => {
  const reviews = await ReviewModel.findByTourId(req.params.tourId);
  res.json({
    success: true,
    count: reviews.length,
    data: reviews,
  });
});

const createReview = asyncHandler(async (req, res) => {
  const { tour_id, rating, title, comment } = req.body;
  const tour = await TourModel.findByIdOrSlug(tour_id);
  if (!tour) {
    throw new AppError('Tour package not found.', 404);
  }

  const review = await ReviewModel.create({
    tourId: tour.id,
    userId: req.user.id,
    reviewerName: req.user.full_name,
    reviewerAvatar: req.user.avatar_url,
    reviewerLocation: req.user.country || 'Verified Traveler',
    rating,
    title,
    comment,
  });

  res.status(201).json({
    success: true,
    message: 'Thank you for sharing your review!',
    data: review,
  });
});

module.exports = {
  getFeaturedReviews,
  getTourReviews,
  createReview,
};
