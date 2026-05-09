const bookmarkService = require('../services/bookmark.service');
const cacheService = require('../services/cache.service');

class BookmarkController {
  async createBookmark(req, res, next) {
    try {
      const id = await bookmarkService.createBookmark(req.user.id, req.params.jobId);
      // Invalidate bookmark cache
      await cacheService.del(`bookmarks:user:${req.user.id}`);
      res.status(201).json({ status: 'success', data: { id } });
    } catch (err) { next(err); }
  }

  async getBookmarksByUser(req, res, next) {
    try {
      const userId = req.user.id;

      // Check cache
      const cached = await cacheService.get(`bookmarks:user:${userId}`);
      if (cached) {
        res.set('X-Data-Source', 'cache');
        return res.json({ status: 'success', data: { bookmarks: cached } });
      }

      const bookmarks = await bookmarkService.getBookmarksByUserWithDetails(userId);
      await cacheService.set(`bookmarks:user:${userId}`, bookmarks);
      res.set('X-Data-Source', 'database');
      res.json({ status: 'success', data: { bookmarks } });
    } catch (err) { next(err); }
  }

  async getBookmarkById(req, res, next) {
    try {
      const bookmark = await bookmarkService.getBookmarkById(req.params.id);
      res.json({ status: 'success', data: bookmark });
    } catch (err) { next(err); }
  }

  async deleteBookmark(req, res, next) {
    try {
      await bookmarkService.deleteBookmark(req.user.id, req.params.jobId);
      // Invalidate bookmark cache
      await cacheService.del(`bookmarks:user:${req.user.id}`);
      res.json({ status: 'success', message: 'Bookmark dihapus' });
    } catch (err) { next(err); }
  }
}
module.exports = new BookmarkController();
