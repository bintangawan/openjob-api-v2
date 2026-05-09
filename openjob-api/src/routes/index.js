const express = require('express');

const userRoutes = require('./user.routes');
const authRoutes = require('./auth.routes');
const companyRoutes = require('./company.routes');
const categoryRoutes = require('./category.routes');
const jobRoutes = require('./job.routes');
const applicationRoutes = require('./application.routes');
const bookmarkRoutes = require('./bookmark.routes');
const documentRoutes = require('./document.routes');
const profileRoutes = require('./profile.routes');

const router = express.Router();

router.use('/', userRoutes);
router.use('/', authRoutes);
router.use('/', companyRoutes);
router.use('/', categoryRoutes);
router.use('/', jobRoutes);
router.use('/', applicationRoutes);
router.use('/', bookmarkRoutes);
router.use('/', documentRoutes);
router.use('/', profileRoutes);

module.exports = router;
