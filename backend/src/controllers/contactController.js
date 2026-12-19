const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const ContactModel = require('../models/contactModel');

const submitContact = asyncHandler(async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  const inquiry = await ContactModel.create({ name, email, phone, subject, message });

  res.status(201).json({
    success: true,
    message: 'Thank you for reaching out! Our travel concierge will respond within 24 hours.',
    data: inquiry,
  });
});

const getAllContactsAdmin = asyncHandler(async (req, res) => {
  const { status = '', search = '' } = req.query;
  const inquiries = await ContactModel.findAll({ status, search });

  res.json({
    success: true,
    count: inquiries.length,
    data: inquiries,
  });
});

const updateContactStatusAdmin = asyncHandler(async (req, res) => {
  const { status, admin_notes } = req.body;
  if (status && !['new', 'in_progress', 'resolved'].includes(status)) {
    throw new AppError('Invalid inquiry status.', 422);
  }

  const updated = await ContactModel.updateStatus(req.params.id, { status, admin_notes });
  if (!updated) {
    throw new AppError('Inquiry not found.', 404);
  }

  res.json({
    success: true,
    message: 'Inquiry updated successfully.',
    data: updated,
  });
});

module.exports = {
  submitContact,
  getAllContactsAdmin,
  updateContactStatusAdmin,
};
