const express = require('express');
const authenticateToken = require('../middlewares/auth');
const bookmarkController = require('../controllers/bookmark.controller');

const router = express.Router();

router.post('/jobs/:jobId/bookmark', authenticateToken, bookmarkController.createBookmark);
router.get('/bookmarks', authenticateToken, bookmarkController.getBookmarksByUser);
router.get('/jobs/:jobId/bookmark/:id', authenticateToken, bookmarkController.getBookmarkById);
router.delete('/jobs/:jobId/bookmark', authenticateToken, bookmarkController.deleteBookmark);

module.exports = router;
