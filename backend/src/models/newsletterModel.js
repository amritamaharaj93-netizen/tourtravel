const { query } = require('../config/db');

const NewsletterModel = {
  async findByEmail(email) {
    const rows = await query('SELECT * FROM newsletter_subscribers WHERE email = ? LIMIT 1', [email]);
    return rows[0] || null;
  },

  async subscribe(email) {
    const existing = await this.findByEmail(email);
    if (existing) {
      return { alreadySubscribed: true, subscriber: existing };
    }
    const result = await query(
      'INSERT INTO newsletter_subscribers (email, is_active) VALUES (?, 1)',
      [email]
    );
    const rows = await query('SELECT * FROM newsletter_subscribers WHERE id = ? LIMIT 1', [result.insertId]);
    return { alreadySubscribed: false, subscriber: rows[0] };
  },

  async findAll() {
    return query('SELECT * FROM newsletter_subscribers ORDER BY subscribed_at DESC');
  },
};

module.exports = NewsletterModel;
