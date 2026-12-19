const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const NewsletterModel = require('../models/newsletterModel');

const subscribe = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const result = await NewsletterModel.subscribe(email);

  if (result.alreadySubscribed) {
    throw new AppError('This email is already subscribed to Wanderly travel dispatches.', 409);
  }

  res.status(201).json({
    success: true,
    message: 'Subscribed! Expect curated travel inspiration and exclusive offers in your inbox.',
    data: result.subscriber,
  });
});

const getAllSubscribersAdmin = asyncHandler(async (req, res) => {
  const subscribers = await NewsletterModel.findAll();
  res.json({
    success: true,
    count: subscribers.length,
    data: subscribers,
  });
});

module.exports = {
  subscribe,
  getAllSubscribersAdmin,
};
