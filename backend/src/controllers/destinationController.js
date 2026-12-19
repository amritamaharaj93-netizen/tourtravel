const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const DestinationModel = require('../models/destinationModel');
const TourModel = require('../models/tourModel');

const getDestinations = asyncHandler(async (req, res) => {
  const { search = '', region = '', featured = '', all = '' } = req.query;
  const includeInactive = all === 'true' && req.user?.role === 'admin';
  const destinations = await DestinationModel.findAll({ search, region, featured, includeInactive });

  res.json({
    success: true,
    count: destinations.length,
    data: destinations,
  });
});

const getDestinationByIdOrSlug = asyncHandler(async (req, res) => {
  const destination = await DestinationModel.findByIdOrSlug(req.params.idOrSlug);
  if (!destination) {
    throw new AppError('Destination not found.', 404);
  }

  const tours = await TourModel.findAll({ destination: destination.id });

  res.json({
    success: true,
    data: {
      ...destination,
      tours,
    },
  });
});

const createDestination = asyncHandler(async (req, res) => {
  const destination = await DestinationModel.create(req.body);
  res.status(201).json({
    success: true,
    message: 'Destination created successfully.',
    data: destination,
  });
});

const updateDestination = asyncHandler(async (req, res) => {
  const updated = await DestinationModel.update(req.params.id, req.body);
  if (!updated) {
    throw new AppError('Destination not found.', 404);
  }

  res.json({
    success: true,
    message: 'Destination updated successfully.',
    data: updated,
  });
});

const deleteDestination = asyncHandler(async (req, res) => {
  const deleted = await DestinationModel.remove(req.params.id);
  if (!deleted) {
    throw new AppError('Destination not found.', 404);
  }

  res.json({
    success: true,
    message: 'Destination deleted successfully.',
  });
});

module.exports = {
  getDestinations,
  getDestinationByIdOrSlug,
  createDestination,
  updateDestination,
  deleteDestination,
};
