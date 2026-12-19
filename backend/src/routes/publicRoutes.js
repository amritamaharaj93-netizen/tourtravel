const express = require('express');
const contactController = require('../controllers/contactController');
const newsletterController = require('../controllers/newsletterController');
const blogController = require('../controllers/blogController');
const validateRequest = require('../middleware/validateMiddleware');
const { contactValidator, newsletterValidator } = require('../validators/engagementValidator');

const router = express.Router();

router.post('/contact', contactValidator, validateRequest, contactController.submitContact);
router.post('/newsletter/subscribe', newsletterValidator, validateRequest, newsletterController.subscribe);
router.get('/blogs', blogController.getBlogs);
router.get('/blogs/:idOrSlug', blogController.getBlogByIdOrSlug);

module.exports = router;
