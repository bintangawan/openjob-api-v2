const express = require('express');
const { validate, schemas } = require('../middlewares/validator');
const authenticateToken = require('../middlewares/auth');
const jobController = require('../controllers/job.controller');

const router = express.Router();

router.get('/jobs', jobController.getJobs);
router.get('/jobs/:id', jobController.getJobById);
router.get('/jobs/company/:companyId', jobController.getJobsByCompany);
router.get('/jobs/category/:categoryId', jobController.getJobsByCategory);
router.post('/jobs', authenticateToken, validate(schemas.job), jobController.createJob);
router.put('/jobs/:id', authenticateToken, validate(schemas.jobUpdate), jobController.updateJob);
router.delete('/jobs/:id', authenticateToken, jobController.deleteJob);

module.exports = router;
