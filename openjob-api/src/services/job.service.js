const pool = require('../config/db');
const { v4: uuidv4 } = require('uuid');
const { NotFoundError } = require('../middlewares/errorHandler');

class JobService {
  async getJobs({ title, 'company-name': companyName }) {
    let query = `
      SELECT j.id, j.company_id, j.category_id, j.title, j.description, 
             j.job_type, j.experience_level, j.location_type, j.location_city, 
             j.salary_min, j.salary_max, j.is_salary_visible,
             c.name as company_name 
      FROM jobs j
      JOIN companies c ON j.company_id = c.id
      WHERE 1=1
    `;
    const values = [];
    
    if (title) {
      values.push(`%${title}%`);
      query += ` AND j.title ILIKE $${values.length}`;
    }
    if (companyName) {
      values.push(`%${companyName}%`);
      query += ` AND c.name ILIKE $${values.length}`;
    }

    const result = await pool.query(query, values);
    return result.rows;
  }

  async getJobById(id) {
    const result = await pool.query(
      'SELECT id, company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status FROM jobs WHERE id = $1',
      [id]
    );
    if (!result.rows.length) throw new NotFoundError('Job tidak ditemukan');
    return result.rows[0];
  }

  async getJobsByCompany(companyId) {
    const result = await pool.query(
      'SELECT id, company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status FROM jobs WHERE company_id = $1',
      [companyId]
    );
    return result.rows;
  }

  async getJobsByCategory(categoryId) {
    const result = await pool.query(
      'SELECT id, company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status FROM jobs WHERE category_id = $1',
      [categoryId]
    );
    return result.rows;
  }

  async createJob({ company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status }) {
    const id = `job-${uuidv4()}`;
    await pool.query(
      'INSERT INTO jobs (id, company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)',
      [id, company_id, category_id, title, description, job_type, experience_level, location_type, location_city, salary_min, salary_max, is_salary_visible, status]
    );
    return id;
  }

  async updateJob(id, updatesObj) {
    const updates = [];
    const values = [];
    let i = 1;
    for (const [key, value] of Object.entries(updatesObj)) {
      updates.push(`${key} = $${i}`);
      values.push(value);
      i++;
    }
    values.push(id);
    
    const result = await pool.query(`UPDATE jobs SET ${updates.join(', ')} WHERE id = $${i} RETURNING id`, values);
    if (!result.rows.length) throw new NotFoundError('Job tidak ditemukan');
  }

  async deleteJob(id) {
    const result = await pool.query('DELETE FROM jobs WHERE id = $1 RETURNING id', [id]);
    if (!result.rows.length) throw new NotFoundError('Job tidak ditemukan');
  }
}
module.exports = new JobService();