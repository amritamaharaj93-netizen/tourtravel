const express = require('express');
const tourController = require('../controllers/tourController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { tourValidator } = require('../validators/tourValidator');

const router = express.Router();

router.get('/', tourController.getTours);
router.get('/:idOrSlug', tourController.getTourByIdOrSlug);

router.post('/', protect, authorize('admin'), tourValidator, validateRequest, tourController.createTour);
router.put('/:id', protect, authorize('admin'), tourValidator, validateRequest, tourController.updateTour);
router.delete('/:id', protect, authorize('admin'), tourController.deleteTour);

module.exports = router;
