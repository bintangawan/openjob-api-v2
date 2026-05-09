const pool = require('../config/db');
const { v4: uuidv4 } = require('uuid');
const { NotFoundError } = require('../middlewares/errorHandler');

class DocumentService {
  async createDocument(user_id, { filename, originalName, size }) {
    const id = `doc-${uuidv4()}`;
    await pool.query(
      'INSERT INTO documents (id, user_id, filename, original_name, size) VALUES ($1, $2, $3, $4, $5)',
      [id, user_id, filename, originalName, size]
    );
    return { id, filename, original_name: originalName, size };
  }

  async getDocuments() {
    const result = await pool.query('SELECT * FROM documents ORDER BY created_at DESC');
    return result.rows;
  }

  async getDocumentById(id) {
    const result = await pool.query('SELECT * FROM documents WHERE id = $1', [id]);
    if (!result.rows.length) throw new NotFoundError('Document tidak ditemukan');
    return result.rows[0];
  }

  async deleteDocument(id) {
    const result = await pool.query('DELETE FROM documents WHERE id = $1 RETURNING id', [id]);
    if (!result.rows.length) throw new NotFoundError('Document tidak ditemukan');
  }
}
module.exports = new DocumentService();
