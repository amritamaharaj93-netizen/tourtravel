const { query } = require('../config/db');
const { safeJsonParse, slugify } = require('../utils/helpers');

function normalizeTour(row) {
  if (!row) return null;
  return {
    ...row,
    price_per_person: Number(row.price_per_person),
    discount_price: row.discount_price !== null ? Number(row.discount_price) : null,
    rating_avg: Number(row.rating_avg),
    itinerary_json: safeJsonParse(row.itinerary_json, []),
    inclusions_json: safeJsonParse(row.inclusions_json, []),
    exclusions_json: safeJsonParse(row.exclusions_json, []),
    gallery_json: safeJsonParse(row.gallery_json, []),
  };
}

const TourModel = {
  async findAll({
    search = '',
    destination = '',
    category = '',
    minPrice = '',
    maxPrice = '',
    difficulty = '',
    featured = '',
    sort = 'featured',
    includeInactive = false,
  } = {}) {
    const conditions = [];
    const params = [];

    if (!includeInactive) {
      conditions.push('t.is_active = 1');
    }
    if (search) {
      conditions.push('(t.title LIKE ? OR t.short_description LIKE ? OR d.name LIKE ? OR d.country LIKE ?)');
      const term = `%${search}%`;
      params.push(term, term, term, term);
    }
    if (destination) {
      if (/^\d+$/.test(String(destination))) {
        conditions.push('t.destination_id = ?');
        params.push(Number(destination));
      } else {
        conditions.push('(d.slug = ? OR d.name LIKE ? OR d.country LIKE ?)');
        params.push(destination, `%${destination}%`, `%${destination}%`);
      }
    }
    if (category) {
      conditions.push('t.category = ?');
      params.push(category);
    }
    if (difficulty) {
      conditions.push('t.difficulty = ?');
      params.push(difficulty);
    }
    if (minPrice !== '' && !Number.isNaN(Number(minPrice))) {
      conditions.push('COALESCE(t.discount_price, t.price_per_person) >= ?');
      params.push(Number(minPrice));
    }
    if (maxPrice !== '' && !Number.isNaN(Number(maxPrice))) {
      conditions.push('COALESCE(t.discount_price, t.price_per_person) <= ?');
      params.push(Number(maxPrice));
    }
    if (featured === 'true' || featured === '1' || featured === true) {
      conditions.push('t.is_featured = 1');
    }

    let orderBy = 't.is_featured DESC, t.rating_avg DESC';
    if (sort === 'price_asc') orderBy = 'COALESCE(t.discount_price, t.price_per_person) ASC';
    else if (sort === 'price_desc') orderBy = 'COALESCE(t.discount_price, t.price_per_person) DESC';
    else if (sort === 'rating') orderBy = 't.rating_avg DESC, t.reviews_count DESC';
    else if (sort === 'duration') orderBy = 't.duration_days ASC';
    else if (sort === 'newest') orderBy = 't.created_at DESC';

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const rows = await query(
      `SELECT t.*, d.name AS destination_name, d.slug AS destination_slug, d.country AS destination_country
       FROM tour_packages t
       INNER JOIN destinations d ON t.destination_id = d.id
       ${whereClause}
       ORDER BY ${orderBy}`,
      params
    );
    return rows.map(normalizeTour);
  },

  async findByIdOrSlug(idOrSlug) {
    const isNumeric = /^\d+$/.test(String(idOrSlug));
    const rows = await query(
      `SELECT t.*, d.name AS destination_name, d.slug AS destination_slug, d.country AS destination_country,
              d.region AS destination_region, d.best_time_to_visit, d.currency, d.language
       FROM tour_packages t
       INNER JOIN destinations d ON t.destination_id = d.id
       WHERE ${isNumeric ? 't.id = ?' : 't.slug = ?'}
       LIMIT 1`,
      [idOrSlug]
    );
    return normalizeTour(rows[0]);
  },

  async create(data) {
    const baseSlug = slugify(data.slug || data.title);
    const existing = await query('SELECT id FROM tour_packages WHERE slug = ?', [baseSlug]);
    const finalSlug = existing.length ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const result = await query(
      `INSERT INTO tour_packages
        (destination_id, title, slug, category, duration_days, duration_label, price_per_person,
         discount_price, max_group_size, difficulty, short_description, overview,
         itinerary_json, inclusions_json, exclusions_json, image_url, gallery_json, is_featured, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        Number(data.destination_id),
        data.title,
        finalSlug,
        data.category,
        Number(data.duration_days),
        data.duration_label || `${data.duration_days} Days / ${Math.max(1, Number(data.duration_days) - 1)} Nights`,
        Number(data.price_per_person),
        data.discount_price ? Number(data.discount_price) : null,
        Number(data.max_group_size || 12),
        data.difficulty || 'Easy',
        data.short_description,
        data.overview,
        JSON.stringify(data.itinerary_json || []),
        JSON.stringify(data.inclusions_json || []),
        JSON.stringify(data.exclusions_json || []),
        data.image_url,
        JSON.stringify(data.gallery_json || []),
        data.is_featured ? 1 : 0,
        data.is_active !== undefined ? (data.is_active ? 1 : 0) : 1,
      ]
    );
    return this.findByIdOrSlug(result.insertId);
  },

  async update(id, data) {
    const existing = await this.findByIdOrSlug(id);
    if (!existing) return null;

    await query(
      `UPDATE tour_packages SET
        destination_id = ?,
        title = ?,
        category = ?,
        duration_days = ?,
        duration_label = ?,
        price_per_person = ?,
        discount_price = ?,
        max_group_size = ?,
        difficulty = ?,
        short_description = ?,
        overview = ?,
        itinerary_json = ?,
        inclusions_json = ?,
        exclusions_json = ?,
        image_url = ?,
        gallery_json = ?,
        is_featured = ?,
        is_active = ?
       WHERE id = ?`,
      [
        data.destination_id !== undefined ? Number(data.destination_id) : existing.destination_id,
        data.title ?? existing.title,
        data.category ?? existing.category,
        data.duration_days !== undefined ? Number(data.duration_days) : existing.duration_days,
        data.duration_label ?? existing.duration_label,
        data.price_per_person !== undefined ? Number(data.price_per_person) : existing.price_per_person,
        data.discount_price !== undefined ? (data.discount_price ? Number(data.discount_price) : null) : existing.discount_price,
        data.max_group_size !== undefined ? Number(data.max_group_size) : existing.max_group_size,
        data.difficulty ?? existing.difficulty,
        data.short_description ?? existing.short_description,
        data.overview ?? existing.overview,
        JSON.stringify(data.itinerary_json ?? existing.itinerary_json),
        JSON.stringify(data.inclusions_json ?? existing.inclusions_json),
        JSON.stringify(data.exclusions_json ?? existing.exclusions_json),
        data.image_url ?? existing.image_url,
        JSON.stringify(data.gallery_json ?? existing.gallery_json),
        data.is_featured !== undefined ? (data.is_featured ? 1 : 0) : existing.is_featured,
        data.is_active !== undefined ? (data.is_active ? 1 : 0) : existing.is_active,
        id,
      ]
    );
    return this.findByIdOrSlug(id);
  },

  async remove(id) {
    const result = await query('DELETE FROM tour_packages WHERE id = ?', [id]);
    return result.affectedRows > 0;
  },

  async refreshRatingStats(tourId) {
    await query(
      `UPDATE tour_packages
       SET rating_avg = COALESCE((SELECT ROUND(AVG(rating), 2) FROM reviews WHERE tour_id = ?), 4.80),
           reviews_count = (SELECT COUNT(*) FROM reviews WHERE tour_id = ?)
       WHERE id = ?`,
      [tourId, tourId, tourId]
    );
  },

  async countTotal() {
    const rows = await query('SELECT COUNT(*) AS total FROM tour_packages');
    return rows[0].total;
  },
};

module.exports = TourModel;
