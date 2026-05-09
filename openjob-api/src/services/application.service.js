const pool = require('../config/db');
const { v4: uuidv4 } = require('uuid');
const { NotFoundError, InvariantError } = require('../middlewares/errorHandler');

class ApplicationService {
  async createApplication(user_id, { job_id, status = 'pending' }) {
    // Check for duplicate application (same user + same job)
    const duplicate = await pool.query(
      'SELECT id FROM applications WHERE user_id = $1 AND job_id = $2',
      [user_id, job_id]
    );
    if (duplicate.rows.length > 0) {
      throw new InvariantError('Anda sudah melamar pekerjaan ini');
    }

    const id = `app-${uuidv4()}`;
    const result = await pool.query(
      'INSERT INTO applications (id, user_id, job_id, status) VALUES ($1, $2, $3, $4) RETURNING id, user_id, job_id, status, created_at',
      [id, user_id, job_id, status]
    );
    return result.rows[0];
  }

  async getApplications() {
    const result = await pool.query(`
      SELECT a.id, a.user_id, a.job_id, a.status, a.created_at,
             j.title, j.description, j.job_type, j.location_type,
             j.location_city, j.salary_min, j.salary_max, j.is_salary_visible
      FROM applications a
      LEFT JOIN jobs j ON a.job_id = j.id
    `);
    return result.rows;
  }

  async getApplicationById(id) {
    const result = await pool.query('SELECT * FROM applications WHERE id = $1', [id]);
    if (!result.rows.length) throw new NotFoundError('Application tidak ditemukan');
    return result.rows[0];
  }

  async getApplicationsByUser(userId) {
    const result = await pool.query(`
      SELECT a.id, a.user_id, a.job_id, a.status, a.created_at,
             j.title, j.description, j.job_type, j.location_type,
             j.location_city, j.salary_min, j.salary_max, j.is_salary_visible
      FROM applications a
      LEFT JOIN jobs j ON a.job_id = j.id
      WHERE a.user_id = $1
    `, [userId]);
    return result.rows;
  }

  async getApplicationsByJob(jobId) {
    const result = await pool.query(`
      SELECT a.id, a.user_id, a.job_id, a.status, a.created_at,
             j.title, j.description, j.job_type, j.location_type,
             j.location_city, j.salary_min, j.salary_max, j.is_salary_visible
      FROM applications a
      LEFT JOIN jobs j ON a.job_id = j.id
      WHERE a.job_id = $1
    `, [jobId]);
    return result.rows;
  }

  async updateApplication(id, { status }) {
    const result = await pool.query('UPDATE applications SET status = $1 WHERE id = $2 RETURNING id', [status, id]);
    if (!result.rows.length) throw new NotFoundError('Application tidak ditemukan');
  }

  async deleteApplication(id) {
    const result = await pool.query('DELETE FROM applications WHERE id = $1 RETURNING id', [id]);
    if (!result.rows.length) throw new NotFoundError('Application tidak ditemukan');
  }

  // For profile - applications with job details (15 keys)
  async getApplicationsByUserWithDetails(userId) {
    const result = await pool.query(`
      SELECT a.id, a.user_id, a.job_id, a.status, a.created_at,
             j.title, j.description, j.job_type, j.experience_level,
             j.location_type, j.location_city, j.salary_min, j.salary_max,
             j.is_salary_visible, j.status as job_status
      FROM applications a
      LEFT JOIN jobs j ON a.job_id = j.id
      WHERE a.user_id = $1
    `, [userId]);
    return result.rows;
  }
}
module.exports = new ApplicationService();
