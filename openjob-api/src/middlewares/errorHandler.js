const errorHandler = (err, req, res, next) => {
  if (err.isJoi) {
    return res.status(400).json({ status: 'failed', message: err.details[0].message });
  }
  if (err.statusCode) {
    return res.status(err.statusCode).json({ status: 'failed', message: err.message });
  }
  if (err.code === '22P02' || err.code === '23503') {
    return res.status(404).json({ status: 'failed', message: 'Resource tidak ditemukan' });
  }
  
  console.error(err);
  res.status(500).json({ status: 'error', message: 'Terjadi kegagalan pada server kami' });
};

class InvariantError extends Error {
  constructor(message) { super(message); this.statusCode = 400; this.name = 'InvariantError'; }
}
class AuthenticationError extends Error {
  constructor(message) { super(message); this.statusCode = 401; this.name = 'AuthenticationError'; }
}
class NotFoundError extends Error {
  constructor(message) { super(message); this.statusCode = 404; this.name = 'NotFoundError'; }
}

module.exports = { errorHandler, InvariantError, AuthenticationError, NotFoundError };