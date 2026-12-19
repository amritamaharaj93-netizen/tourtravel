const { query } = require('../config/db');

const PUBLIC_USER_COLS =
  'id, full_name, email, phone, country, avatar_url, role, is_active, created_at, updated_at';

const UserModel = {
  async findByEmail(email) {
    const rows = await query('SELECT * FROM users WHERE email = ? LIMIT 1', [email]);
    return rows[0] || null;
  },

  async findById(id) {
    const rows = await query(`SELECT ${PUBLIC_USER_COLS} FROM users WHERE id = ? LIMIT 1`, [id]);
    return rows[0] || null;
  },

  async findByIdWithPassword(id) {
    const rows = await query('SELECT * FROM users WHERE id = ? LIMIT 1', [id]);
    return rows[0] || null;
  },

  async create({ full_name, email, password_hash, phone = null, country = null, role = 'user' }) {
    const result = await query(
      `INSERT INTO users (full_name, email, password_hash, phone, country, role)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [full_name, email, password_hash, phone, country, role]
    );
    return this.findById(result.insertId);
  },

  async updateProfile(id, { full_name, phone, country, avatar_url }) {
    await query(
      `UPDATE users
       SET full_name = COALESCE(?, full_name),
           phone = COALESCE(?, phone),
           country = COALESCE(?, country),
           avatar_url = COALESCE(?, avatar_url)
       WHERE id = ?`,
      [full_name ?? null, phone ?? null, country ?? null, avatar_url ?? null, id]
    );
    return this.findById(id);
  },

  async updatePassword(id, password_hash) {
    await query('UPDATE users SET password_hash = ? WHERE id = ?', [password_hash, id]);
  },

  async listAll({ search = '', role = '' } = {}) {
    const conditions = [];
    const params = [];

    if (search) {
      conditions.push('(full_name LIKE ? OR email LIKE ? OR country LIKE ?)');
      const term = `%${search}%`;
      params.push(term, term, term);
    }
    if (role) {
      conditions.push('role = ?');
      params.push(role);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    return query(
      `SELECT ${PUBLIC_USER_COLS},
        (SELECT COUNT(*) FROM bookings b WHERE b.user_id = users.id) AS bookings_count
       FROM users
       ${whereClause}
       ORDER BY created_at DESC`,
      params
    );
  },

  async adminUpdate(id, { role, is_active }) {
    await query(
      `UPDATE users
       SET role = COALESCE(?, role),
           is_active = COALESCE(?, is_active)
       WHERE id = ?`,
      [role ?? null, is_active ?? null, id]
    );
    return this.findById(id);
  },

  async countTotal() {
    const rows = await query('SELECT COUNT(*) AS total FROM users');
    return rows[0].total;
  },
};

module.exports = UserModel;
