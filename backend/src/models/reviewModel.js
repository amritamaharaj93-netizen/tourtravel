const { query } = require('../config/db');
const TourModel = require('./tourModel');

const ReviewModel = {
  async findByTourId(tourId) {
    return query(
      `SELECT r.*, u.avatar_url AS user_avatar
       FROM reviews r
       LEFT JOIN users u ON r.user_id = u.id
       WHERE r.tour_id = ?
       ORDER BY r.created_at DESC`,
      [tourId]
    );
  },

  async findFeatured(limit = 6) {
    const safeLimit = Math.max(1, Math.min(20, Number(limit) || 6));
    return query(
      `SELECT r.*, t.title AS tour_title, t.slug AS tour_slug, d.name AS destination_name
       FROM reviews r
       INNER JOIN tour_packages t ON r.tour_id = t.id
       INNER JOIN destinations d ON t.destination_id = d.id
       WHERE r.is_featured = 1
       ORDER BY r.created_at DESC
       LIMIT ${safeLimit}`
    );
  },

  async create({ tourId, userId, reviewerName, reviewerAvatar, reviewerLocation, rating, title, comment }) {
    const result = await query(
      `INSERT INTO reviews
        (tour_id, user_id, reviewer_name, reviewer_avatar, reviewer_location, rating, title, comment, is_featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0)`,
      [
        Number(tourId),
        userId || null,
        reviewerName,
        reviewerAvatar || null,
        reviewerLocation || 'Verified Traveler',
        Number(rating),
        title,
        comment,
      ]
    );
    await TourModel.refreshRatingStats(Number(tourId));
    const rows = await query('SELECT * FROM reviews WHERE id = ? LIMIT 1', [result.insertId]);
    return rows[0];
  },
};

module.exports = ReviewModel;
