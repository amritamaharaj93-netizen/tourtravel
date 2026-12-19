const express = require('express');
const destinationController = require('../controllers/destinationController');
const { protect, authorize } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { destinationValidator } = require('../validators/destinationValidator');

const router = express.Router();

router.get('/', destinationController.getDestinations);
router.get('/:idOrSlug', destinationController.getDestinationByIdOrSlug);

router.post(
  '/',
  protect,
  authorize('admin'),
  destinationValidator,
  validateRequest,
  destinationController.createDestination
);
router.put(
  '/:id',
  protect,
  authorize('admin'),
  destinationValidator,
  validateRequest,
  destinationController.updateDestination
);
router.delete('/:id', protect, authorize('admin'), destinationController.deleteDestination);

module.exports = router;
