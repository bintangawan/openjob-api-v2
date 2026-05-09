const pool = require('../config/db');
const { v4: uuidv4 } = require('uuid');
const { NotFoundError } = require('../middlewares/errorHandler');

class CompanyService {
  async getCompanies() {
    const result = await pool.query('SELECT * FROM companies');
    return result.rows;
  }
  async getCompanyById(id) {
    const result = await pool.query('SELECT * FROM companies WHERE id = $1', [id]);
    if (!result.rows.length) throw new NotFoundError('Company tidak ditemukan');
    return result.rows[0];
  }
  async createCompany({ name, location, description }, userId) {
    const id = `company-${uuidv4()}`;
    await pool.query(
      'INSERT INTO companies (id, name, location, description, user_id) VALUES ($1, $2, $3, $4, $5)',
      [id, name, location, description, userId || null]
    );
    return id;
  }
  async updateCompany(id, { name, location, description }) {
    const result = await pool.query('UPDATE companies SET name = $1, location = $2, description = $3 WHERE id = $4 RETURNING id', [name, location, description, id]);
    if (!result.rows.length) throw new NotFoundError('Company tidak ditemukan');
  }
  async deleteCompany(id) {
    const result = await pool.query('DELETE FROM companies WHERE id = $1 RETURNING id', [id]);
    if (!result.rows.length) throw new NotFoundError('Company tidak ditemukan');
  }
}
module.exports = new CompanyService();
