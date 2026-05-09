const pool = require('../config/db');
const { v4: uuidv4 } = require('uuid');
const { NotFoundError } = require('../middlewares/errorHandler');

class BookmarkService {
  async createBookmark(user_id, job_id) {
    const id = `bookmark-${uuidv4()}`;
    await pool.query('INSERT INTO bookmarks (id, user_id, job_id) VALUES ($1, $2, $3)', [id, user_id, job_id]);
    return id;
  }

  async getBookmarksByUser(userId) {
    const result = await pool.query('SELECT * FROM bookmarks WHERE user_id = $1', [userId]);
    return result.rows;
  }

  // With full job details for GET /bookmarks (18 keys total)
  async getBookmarksByUserWithDetails(userId) {
    const result = await pool.query(`
      SELECT b.id, b.user_id, b.job_id, b.created_at,
             j.company_id, j.category_id, j.title, j.description,
             j.job_type, j.experience_level, j.location_type, j.location_city,
             j.salary_min, j.salary_max, j.is_salary_visible,
             j.status as job_status, j.created_at as job_created_at,
             c.name as company_name
      FROM bookmarks b
      LEFT JOIN jobs j ON b.job_id = j.id
      LEFT JOIN companies c ON j.company_id = c.id
      WHERE b.user_id = $1
    `, [userId]);
    return result.rows;
  }

  async getBookmarkById(id) {
    const result = await pool.query('SELECT * FROM bookmarks WHERE id = $1', [id]);
    if (!result.rows.length) throw new NotFoundError('Bookmark tidak ditemukan');
    return result.rows[0];
  }

  async deleteBookmark(user_id, job_id) {
    const result = await pool.query('DELETE FROM bookmarks WHERE user_id = $1 AND job_id = $2 RETURNING id', [user_id, job_id]);
    if (!result.rows.length) throw new NotFoundError('Bookmark tidak ditemukan');
  }
}
module.exports = new BookmarkService();
