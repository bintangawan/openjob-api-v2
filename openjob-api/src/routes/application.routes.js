const express = require('express');
const { validate, schemas } = require('../middlewares/validator');
const authenticateToken = require('../middlewares/auth');
const applicationController = require('../controllers/application.controller');

const router = express.Router();

router.post('/applications', authenticateToken, validate(schemas.application), applicationController.createApplication);
router.get('/applications', authenticateToken, applicationController.getApplications);
router.get('/applications/:id', authenticateToken, applicationController.getApplicationById);
router.get('/applications/user/:userId', authenticateToken, applicationController.getApplicationsByUser);
router.get('/applications/job/:jobId', authenticateToken, applicationController.getApplicationsByJob);
router.put('/applications/:id', authenticateToken, validate(schemas.applicationUpdate), applicationController.updateApplication);
router.delete('/applications/:id', authenticateToken, applicationController.deleteApplication);

module.exports = router;
