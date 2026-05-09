const jwt = require('jsonwebtoken');
const { AuthenticationError } = require('./errorHandler');

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) throw new AuthenticationError('Token tidak ditemukan');

  jwt.verify(token, process.env.ACCESS_TOKEN_KEY, (err, user) => {
    if (err) throw new AuthenticationError('Token tidak valid');
    req.user = user;
    next();
  });
};

module.exports = authenticateToken;