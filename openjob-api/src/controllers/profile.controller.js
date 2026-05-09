const userService = require('../services/user.service');
const applicationService = require('../services/application.service');
const bookmarkService = require('../services/bookmark.service');

class ProfileController {
  async getProfile(req, res, next) {
    try {
      const user = await userService.getUserById(req.user.id);
      res.json({ status: 'success', data: user });
    } catch (err) { next(err); }
  }

  async getProfileApplications(req, res, next) {
    try {
      const applications = await applicationService.getApplicationsByUserWithDetails(req.user.id);
      res.json({ status: 'success', data: { applications } });
    } catch (err) { next(err); }
  }

  async getProfileBookmarks(req, res, next) {
    try {
      const bookmarks = await bookmarkService.getBookmarksByUserWithDetails(req.user.id);
      res.json({ status: 'success', data: { bookmarks } });
    } catch (err) { next(err); }
  }
}
module.exports = new ProfileController();
