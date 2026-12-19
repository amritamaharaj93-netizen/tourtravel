const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const TourModel = require('../models/tourModel');
const ReviewModel = require('../models/reviewModel');

const getTours = asyncHandler(async (req, res) => {
  const {
    search = '',
    destination = '',
    category = '',
    minPrice = '',
    maxPrice = '',
    difficulty = '',
    featured = '',
    sort = 'featured',
    all = '',
  } = req.query;

  const includeInactive = all === 'true' && req.user?.role === 'admin';
  const tours = await TourModel.findAll({
    search,
    destination,
    category,
    minPrice,
    maxPrice,
    difficulty,
    featured,
    sort,
    includeInactive,
  });

  res.json({
    success: true,
    count: tours.length,
    data: tours,
  });
});

const getTourByIdOrSlug = asyncHandler(async (req, res) => {
  const tour = await TourModel.findByIdOrSlug(req.params.idOrSlug);
  if (!tour) {
    throw new AppError('Tour package not found.', 404);
  }

  const reviews = await ReviewModel.findByTourId(tour.id);

  res.json({
    success: true,
    data: {
      ...tour,
      reviews,
    },
  });
});

const createTour = asyncHandler(async (req, res) => {
  const tour = await TourModel.create(req.body);
  res.status(201).json({
    success: true,
    message: 'Tour package created successfully.',
    data: tour,
  });
});

const updateTour = asyncHandler(async (req, res) => {
  const updated = await TourModel.update(req.params.id, req.body);
  if (!updated) {
    throw new AppError('Tour package not found.', 404);
  }

  res.json({
    success: true,
    message: 'Tour package updated successfully.',
    data: updated,
  });
});

const deleteTour = asyncHandler(async (req, res) => {
  const deleted = await TourModel.remove(req.params.id);
  if (!deleted) {
    throw new AppError('Tour package not found.', 404);
  }

  res.json({
    success: true,
    message: 'Tour package deleted successfully.',
  });
});

module.exports = {
  getTours,
  getTourByIdOrSlug,
  createTour,
  updateTour,
  deleteTour,
};
