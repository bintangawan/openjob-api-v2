const pool = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { AuthenticationError, InvariantError } = require('../middlewares/errorHandler');

class AuthService {
  async login({ email, password }) {
    const result = await pool.query('SELECT id, password FROM users WHERE email = $1', [email]);
    if (!result.rows.length) throw new AuthenticationError('Kredensial salah');
    
    const match = await bcrypt.compare(password, result.rows[0].password);
    if (!match) throw new AuthenticationError('Kredensial salah');
    
    const payload = { id: result.rows[0].id };
    const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_KEY, { expiresIn: '3h' });
    const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_KEY);
    
    await pool.query('INSERT INTO authentications (token) VALUES ($1)', [refreshToken]);
    return { accessToken, refreshToken };
  }

  async refresh(refreshToken) {
    const check = await pool.query('SELECT token FROM authentications WHERE token = $1', [refreshToken]);
    if (!check.rows.length) throw new InvariantError('Refresh token tidak valid');
    
    return new Promise((resolve, reject) => {
      jwt.verify(refreshToken, process.env.REFRESH_TOKEN_KEY, (err, user) => {
        if (err) return reject(new InvariantError('Refresh token tidak valid'));
        const accessToken = jwt.sign({ id: user.id }, process.env.ACCESS_TOKEN_KEY, { expiresIn: '3h' });
        resolve(accessToken);
      });
    });
  }

  async logout(refreshToken) {
    const result = await pool.query('DELETE FROM authentications WHERE token = $1 RETURNING token', [refreshToken]);
    if (!result.rows.length) throw new InvariantError('Refresh token tidak valid');
  }
}
module.exports = new AuthService();
