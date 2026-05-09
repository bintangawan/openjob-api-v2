const pool = require('../config/db');
const { v4: uuidv4 } = require('uuid');
const { NotFoundError } = require('../middlewares/errorHandler');

class CategoryService {
  async getCategories() {
    const result = await pool.query('SELECT * FROM categories');
    return result.rows;
  }
  async getCategoryById(id) {
    const result = await pool.query('SELECT * FROM categories WHERE id = $1', [id]);
    if (!result.rows.length) throw new NotFoundError('Category tidak ditemukan');
    return result.rows[0];
  }
  async createCategory({ name }) {
    const id = `category-${uuidv4()}`;
    await pool.query('INSERT INTO categories (id, name) VALUES ($1, $2)', [id, name]);
    return id;
  }
  async updateCategory(id, { name }) {
    const result = await pool.query('UPDATE categories SET name = $1 WHERE id = $2 RETURNING id', [name, id]);
    if (!result.rows.length) throw new NotFoundError('Category tidak ditemukan');
  }
  async deleteCategory(id) {
    const result = await pool.query('DELETE FROM categories WHERE id = $1 RETURNING id', [id]);
    if (!result.rows.length) throw new NotFoundError('Category tidak ditemukan');
  }
}
module.exports = new CategoryService();
