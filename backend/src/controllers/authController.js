const bcrypt = require('bcryptjs');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { signToken } = require('../utils/jwt');
const UserModel = require('../models/userModel');

const register = asyncHandler(async (req, res) => {
  const { full_name, email, password, phone, country } = req.body;

  const existing = await UserModel.findByEmail(email);
  if (existing) {
    throw new AppError('An account with this email already exists.', 409);
  }

  const password_hash = await bcrypt.hash(password, 10);
  const user = await UserModel.create({
    full_name,
    email,
    password_hash,
    phone: phone || null,
    country: country || null,
    role: 'user',
  });

  const token = signToken({ id: user.id, role: user.role });

  res.status(201).json({
    success: true,
    message: 'Welcome to Wanderly! Your account has been created.',
    data: { user, token },
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const userWithPass = await UserModel.findByEmail(email);
  if (!userWithPass) {
    throw new AppError('Invalid email or password.', 401);
  }

  if (!userWithPass.is_active) {
    throw new AppError('Your account has been deactivated. Please contact support.', 403);
  }

  const isMatch = await bcrypt.compare(password, userWithPass.password_hash);
  if (!isMatch) {
    throw new AppError('Invalid email or password.', 401);
  }

  const user = await UserModel.findById(userWithPass.id);
  const token = signToken({ id: user.id, role: user.role });

  res.json({
    success: true,
    message: 'Logged in successfully.',
    data: { user, token },
  });
});

const getMe = asyncHandler(async (req, res) => {
  res.json({
    success: true,
    data: { user: req.user },
  });
});

const updateProfile = asyncHandler(async (req, res) => {
  const { full_name, phone, country, avatar_url } = req.body;
  const updatedUser = await UserModel.updateProfile(req.user.id, {
    full_name,
    phone,
    country,
    avatar_url,
  });

  res.json({
    success: true,
    message: 'Profile updated successfully.',
    data: { user: updatedUser },
  });
});

const changePassword = asyncHandler(async (req, res) => {
  const { current_password, new_password } = req.body;
  if (!current_password || !new_password || new_password.length < 6) {
    throw new AppError('Provide current password and a new password of at least 6 characters.', 422);
  }

  const userWithPass = await UserModel.findByIdWithPassword(req.user.id);
  const isMatch = await bcrypt.compare(current_password, userWithPass.password_hash);
  if (!isMatch) {
    throw new AppError('Current password is incorrect.', 400);
  }

  const password_hash = await bcrypt.hash(new_password, 10);
  await UserModel.updatePassword(req.user.id, password_hash);

  res.json({
    success: true,
    message: 'Password updated successfully.',
  });
});

module.exports = {
  register,
  login,
  getMe,
  updateProfile,
  changePassword,
};
