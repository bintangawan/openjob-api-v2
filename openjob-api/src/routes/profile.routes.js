const express = require('express');
const authenticateToken = require('../middlewares/auth');
const profileController = require('../controllers/profile.controller');

const router = express.Router();

router.get('/profile', authenticateToken, profileController.getProfile);
router.get('/profile/applications', authenticateToken, profileController.getProfileApplications);
router.get('/profile/bookmarks', authenticateToken, profileController.getProfileBookmarks);

module.exports = router;
