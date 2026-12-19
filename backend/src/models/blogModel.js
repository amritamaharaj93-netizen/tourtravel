const { query } = require('../config/db');

const BlogModel = {
  async findAll({ category = '', search = '', limit = null } = {}) {
    const conditions = [];
    const params = [];

    if (category) {
      conditions.push('category = ?');
      params.push(category);
    }
    if (search) {
      conditions.push('(title LIKE ? OR excerpt LIKE ? OR content LIKE ?)');
      const term = `%${search}%`;
      params.push(term, term, term);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const limitSql = limit ? `LIMIT ${Math.max(1, Math.min(50, Number(limit)))}` : '';

    return query(
      `SELECT * FROM blog_posts ${whereClause} ORDER BY published_at DESC, id DESC ${limitSql}`,
      params
    );
  },

  async findByIdOrSlug(idOrSlug) {
    const isNumeric = /^\d+$/.test(String(idOrSlug));
    const rows = await query(
      `SELECT * FROM blog_posts WHERE ${isNumeric ? 'id = ?' : 'slug = ?'} LIMIT 1`,
      [idOrSlug]
    );
    return rows[0] || null;
  },
};

module.exports = BlogModel;
