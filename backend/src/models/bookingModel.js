const { pool, query } = require('../config/db');
const { generateBookingReference } = require('../utils/helpers');

const BookingModel = {
  async createWithTravelers({
    userId,
    tourId,
    travelDate,
    numTravelers,
    specialRequests,
    contactPhone,
    contactEmail,
    travelers = [],
  }) {
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      const [tourRows] = await conn.execute(
        'SELECT id, title, price_per_person, discount_price, max_group_size, is_active FROM tour_packages WHERE id = ? LIMIT 1',
        [tourId]
      );
      const tour = tourRows[0];
      if (!tour || !tour.is_active) {
        const err = new Error('Selected tour package is unavailable.');
        err.statusCode = 404;
        throw err;
      }

      if (numTravelers > tour.max_group_size) {
        const err = new Error(`Maximum group size for this tour is ${tour.max_group_size} travelers.`);
        err.statusCode = 400;
        throw err;
      }

      const unitPrice = Number(tour.discount_price || tour.price_per_person);
      const totalAmount = Number((unitPrice * Number(numTravelers)).toFixed(2));

      let bookingRef = generateBookingReference();
      // Ensure reference uniqueness
      for (let i = 0; i < 5; i += 1) {
        const [exists] = await conn.execute(
          'SELECT id FROM bookings WHERE booking_reference = ? LIMIT 1',
          [bookingRef]
        );
        if (!exists.length) break;
        bookingRef = generateBookingReference();
      }

      const [bookingRes] = await conn.execute(
        `INSERT INTO bookings
          (booking_reference, user_id, tour_id, travel_date, num_travelers, total_amount,
           status, payment_status, special_requests, contact_phone, contact_email)
         VALUES (?, ?, ?, ?, ?, ?, 'confirmed', 'paid', ?, ?, ?)`,
        [
          bookingRef,
          userId,
          tourId,
          travelDate,
          Number(numTravelers),
          totalAmount,
          specialRequests || null,
          contactPhone,
          contactEmail,
        ]
      );

      const bookingId = bookingRes.insertId;

      if (Array.isArray(travelers) && travelers.length > 0) {
        for (const t of travelers) {
          await conn.execute(
            `INSERT INTO booking_travelers (booking_id, full_name, age, gender, passport_number, nationality)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [
              bookingId,
              t.full_name,
              Number(t.age),
              t.gender || 'Other',
              t.passport_number || null,
              t.nationality || null,
            ]
          );
        }
      }

      await conn.commit();
      return this.findById(bookingId);
    } catch (err) {
      await conn.rollback();
      throw err;
    } finally {
      conn.release();
    }
  },

  async findById(id) {
    const rows = await query(
      `SELECT b.*, t.title AS tour_title, t.slug AS tour_slug, t.duration_label, t.image_url AS tour_image,
              d.name AS destination_name, d.country AS destination_country,
              u.full_name AS user_name, u.email AS user_email
       FROM bookings b
       INNER JOIN tour_packages t ON b.tour_id = t.id
       INNER JOIN destinations d ON t.destination_id = d.id
       INNER JOIN users u ON b.user_id = u.id
       WHERE b.id = ?
       LIMIT 1`,
      [id]
    );
    if (!rows.length) return null;
    const booking = { ...rows[0], total_amount: Number(rows[0].total_amount) };
    booking.travelers = await query(
      'SELECT id, full_name, age, gender, passport_number, nationality FROM booking_travelers WHERE booking_id = ? ORDER BY id ASC',
      [id]
    );
    return booking;
  },

  async findByUserId(userId) {
    const rows = await query(
      `SELECT b.*, t.title AS tour_title, t.slug AS tour_slug, t.duration_label, t.image_url AS tour_image,
              d.name AS destination_name, d.country AS destination_country
       FROM bookings b
       INNER JOIN tour_packages t ON b.tour_id = t.id
       INNER JOIN destinations d ON t.destination_id = d.id
       WHERE b.user_id = ?
       ORDER BY b.created_at DESC`,
      [userId]
    );
    return rows.map((r) => ({ ...r, total_amount: Number(r.total_amount) }));
  },

  async findAllAdmin({ status = '', search = '' } = {}) {
    const conditions = [];
    const params = [];

    if (status) {
      conditions.push('b.status = ?');
      params.push(status);
    }
    if (search) {
      conditions.push('(b.booking_reference LIKE ? OR u.full_name LIKE ? OR u.email LIKE ? OR t.title LIKE ?)');
      const term = `%${search}%`;
      params.push(term, term, term, term);
    }

    const whereClause = conditions.length ? `WHERE ${conditions.join(' AND ')}` : '';
    const rows = await query(
      `SELECT b.*, t.title AS tour_title, t.slug AS tour_slug, t.duration_label,
              d.name AS destination_name,
              u.full_name AS user_name, u.email AS user_email
       FROM bookings b
       INNER JOIN tour_packages t ON b.tour_id = t.id
       INNER JOIN destinations d ON t.destination_id = d.id
       INNER JOIN users u ON b.user_id = u.id
       ${whereClause}
       ORDER BY b.created_at DESC`,
      params
    );
    return rows.map((r) => ({ ...r, total_amount: Number(r.total_amount) }));
  },

  async updateStatus(id, status, paymentStatus = null) {
    const cancelledAtSql = status === 'cancelled' ? ', cancelled_at = NOW()' : '';
    const paymentSql = paymentStatus ? ', payment_status = ?' : '';
    const params = paymentStatus ? [status, paymentStatus, id] : [status, id];

    await query(
      `UPDATE bookings SET status = ?${paymentSql}${cancelledAtSql} WHERE id = ?`,
      params
    );
    return this.findById(id);
  },

  async getStatsSummary() {
    const [totals] = await query(
      `SELECT
        COUNT(*) AS total_bookings,
        SUM(CASE WHEN status IN ('confirmed', 'completed') THEN total_amount ELSE 0 END) AS total_revenue,
        SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) AS confirmed_bookings,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pending_bookings,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) AS cancelled_bookings
       FROM bookings`
    );
    return {
      total_bookings: Number(totals.total_bookings || 0),
      total_revenue: Number(totals.total_revenue || 0),
      confirmed_bookings: Number(totals.confirmed_bookings || 0),
      pending_bookings: Number(totals.pending_bookings || 0),
      cancelled_bookings: Number(totals.cancelled_bookings || 0),
    };
  },
};

module.exports = BookingModel;
