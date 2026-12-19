const { query } = require('../config/db');

const ContactModel = {
  async create({ name, email, phone = null, subject, message }) {
    const result = await query(
      `INSERT INTO contact_messages (name, email, phone, subject, message, status)
       VALUES (?, ?, ?, ?, ?, 'new')`,
      [name, email, phone, subject, message]
    );
    const rows = await query('SELECT * FROM contact_messages WHERE id = ? LIMIT 1', [result.insertId]);
    return rows[0];
  },

  async findAll({ status = '', search = '' } = {}) {
    const conditions = [];
    const params = [];

    if (status) {
      conditions.push('status = ?');
      params.push(status);
    }
    if (search) {
      conditions.push('(name LIKE ? OR email LIKE ? OR subject LIKE ? OR message LIKE ?)');
      const term = `%${search}%`;
      params.push(term, term, term, term);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    return query(
      `SELECT * FROM contact_messages ${whereClause} ORDER BY created_at DESC`,
      params
    );
  },

  async updateStatus(id, { status, admin_notes }) {
    await query(
      `UPDATE contact_messages
       SET status = COALESCE(?, status),
           admin_notes = COALESCE(?, admin_notes)
       WHERE id = ?`,
      [status ?? null, admin_notes ?? null, id]
    );
    const rows = await query('SELECT * FROM contact_messages WHERE id = ? LIMIT 1', [id]);
    return rows[0] || null;
  },
};

module.exports = ContactModel;
