const authService = require('../services/auth.service');

class AuthController {
  async login(req, res, next) {
    try {
      const tokens = await authService.login(req.body);
      res.json({ status: 'success', data: tokens });
    } catch (err) { next(err); }
  }

  async refresh(req, res, next) {
    try {
      const { refreshToken } = req.body;
      const accessToken = await authService.refresh(refreshToken);
      res.json({ status: 'success', data: { accessToken } });
    } catch (err) { next(err); }
  }

  async logout(req, res, next) {
    try {
      const { refreshToken } = req.body;
      await authService.logout(refreshToken);
      res.json({ status: 'success', message: 'Refresh token berhasil dihapus' });
    } catch (err) { next(err); }
  }
}
module.exports = new AuthController();
