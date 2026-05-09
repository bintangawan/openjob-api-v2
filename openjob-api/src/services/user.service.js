const pool = require('../config/db');
const { v4: uuidv4 } = require('uuid');
const bcrypt = require('bcrypt');
const { InvariantError, NotFoundError } = require('../middlewares/errorHandler');

class UserService {
  // Tambahkan default value 'user' pada parameter role
  async register({ name, email, password, role = 'user' }) {
    const checkEmail = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (checkEmail.rows.length > 0) throw new InvariantError('Email sudah digunakan');
    
    const id = `user-${uuidv4()}`;
    const hashedPassword = await bcrypt.hash(password, 10);
    await pool.query(
      'INSERT INTO users (id, name, email, password, role) VALUES ($1, $2, $3, $4, $5)',
      [id, name, email, hashedPassword, role]
    );
    return id;
  }

  async getUserById(id) {
    const result = await pool.query('SELECT id, name, email, role FROM users WHERE id = $1', [id]);
    if (!result.rows.length) throw new NotFoundError('User tidak ditemukan');
    return result.rows[0];
  }
}

module.exports = new UserService();