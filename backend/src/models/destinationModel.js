const { query } = require('../config/db');
const { safeJsonParse, slugify } = require('../utils/helpers');

function normalizeDestination(row) {
  if (!row) return null;
  return {
    ...row,
    gallery_json: safeJsonParse(row.gallery_json, []),
    highlights_json: safeJsonParse(row.highlights_json, []),
  };
}

const DestinationModel = {
  async findAll({ search = '', region = '', featured = '', includeInactive = false } = {}) {
    const conditions = [];
    const params = [];

    if (!includeInactive) {
      conditions.push('d.is_active = 1');
    }
    if (search) {
      conditions.push('(d.name LIKE ? OR d.country LIKE ? OR d.region LIKE ? OR d.short_description LIKE ?)');
      const term = `%${search}%`;
      params.push(term, term, term, term);
    }
    if (region) {
      conditions.push('d.region = ?');
      params.push(region);
    }
    if (featured === 'true' || featured === '1' || featured === true) {
      conditions.push('d.is_featured = 1');
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const rows = await query(
      `SELECT d.*,
        (SELECT COUNT(*) FROM tour_packages t WHERE t.destination_id = d.id AND t.is_active = 1) AS tours_count,
        (SELECT MIN(COALESCE(t.discount_price, t.price_per_person)) FROM tour_packages t WHERE t.destination_id = d.id AND t.is_active = 1) AS starting_price
       FROM destinations d
       ${whereClause}
       ORDER BY d.is_featured DESC, d.created_at ASC`,
      params
    );
    return rows.map(normalizeDestination);
  },

  async findByIdOrSlug(idOrSlug) {
    const isNumeric = /^\d+$/.test(String(idOrSlug));
    const rows = await query(
      `SELECT d.*,
        (SELECT COUNT(*) FROM tour_packages t WHERE t.destination_id = d.id AND t.is_active = 1) AS tours_count
       FROM destinations d
       WHERE ${isNumeric ? 'd.id = ?' : 'd.slug = ?'}
       LIMIT 1`,
      [idOrSlug]
    );
    return normalizeDestination(rows[0]);
  },

  async create(data) {
    const baseSlug = slugify(data.slug || data.name);
    const existing = await query('SELECT id FROM destinations WHERE slug = ?', [baseSlug]);
    const finalSlug = existing.length ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const result = await query(
      `INSERT INTO destinations
        (name, slug, country, region, short_description, description, image_url, gallery_json,
         best_time_to_visit, currency, language, climate, highlights_json, is_featured, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.name,
        finalSlug,
        data.country,
        data.region,
        data.short_description,
        data.description,
        data.image_url,
        JSON.stringify(data.gallery_json || []),
        data.best_time_to_visit || null,
        data.currency || null,
        data.language || null,
        data.climate || null,
        JSON.stringify(data.highlights_json || []),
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
      `UPDATE destinations SET
        name = ?,
        country = ?,
        region = ?,
        short_description = ?,
        description = ?,
        image_url = ?,
        gallery_json = ?,
        best_time_to_visit = ?,
        currency = ?,
        language = ?,
        climate = ?,
        highlights_json = ?,
        is_featured = ?,
        is_active = ?
       WHERE id = ?`,
      [
        data.name ?? existing.name,
        data.country ?? existing.country,
        data.region ?? existing.region,
        data.short_description ?? existing.short_description,
        data.description ?? existing.description,
        data.image_url ?? existing.image_url,
        JSON.stringify(data.gallery_json ?? existing.gallery_json),
        data.best_time_to_visit ?? existing.best_time_to_visit,
        data.currency ?? existing.currency,
        data.language ?? existing.language,
        data.climate ?? existing.climate,
        JSON.stringify(data.highlights_json ?? existing.highlights_json),
        data.is_featured !== undefined ? (data.is_featured ? 1 : 0) : existing.is_featured,
        data.is_active !== undefined ? (data.is_active ? 1 : 0) : existing.is_active,
        id,
      ]
    );
    return this.findByIdOrSlug(id);
  },

  async remove(id) {
    const result = await query('DELETE FROM destinations WHERE id = ?', [id]);
    return result.affectedRows > 0;
  },

  async countTotal() {
    const rows = await query('SELECT COUNT(*) AS total FROM destinations');
    return rows[0].total;
  },
};

module.exports = DestinationModel;
