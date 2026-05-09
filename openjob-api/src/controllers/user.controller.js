const userService = require('../services/user.service');
const cacheService = require('../services/cache.service');

class UserController {
  async register(req, res, next) {
    try {
      const id = await userService.register(req.body);
      res.status(201).json({ status: 'success', data: { id } });
    } catch (err) { next(err); }
  }

  async getUserById(req, res, next) {
    try {
      const { id } = req.params;

      // Check cache
      const cached = await cacheService.get(`users:${id}`);
      if (cached) {
        res.set('X-Data-Source', 'cache');
        return res.json({ status: 'success', data: cached });
      }

      const user = await userService.getUserById(id);
      await cacheService.set(`users:${id}`, user);
      res.set('X-Data-Source', 'database');
      res.json({ status: 'success', data: user });
    } catch (err) { next(err); }
  }

  async updateUser(req, res, next) {
    try {
      await userService.updateUser(req.params.id, req.body);
      // Invalidate cache
      await cacheService.del(`users:${req.params.id}`);
      res.json({ status: 'success', message: 'User diperbarui' });
    } catch (err) { next(err); }
  }
}
module.exports = new UserController();