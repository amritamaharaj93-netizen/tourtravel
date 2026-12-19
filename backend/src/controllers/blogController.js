const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const BlogModel = require('../models/blogModel');

const getBlogs = asyncHandler(async (req, res) => {
  const { category = '', search = '', limit = '' } = req.query;
  const posts = await BlogModel.findAll({ category, search, limit });

  res.json({
    success: true,
    count: posts.length,
    data: posts,
  });
});

const getBlogByIdOrSlug = asyncHandler(async (req, res) => {
  const post = await BlogModel.findByIdOrSlug(req.params.idOrSlug);
  if (!post) {
    throw new AppError('Blog article not found.', 404);
  }

  res.json({
    success: true,
    data: post,
  });
});

module.exports = {
  getBlogs,
  getBlogByIdOrSlug,
};
