const express = require('express');
const { validate, schemas } = require('../middlewares/validator');
const authenticateToken = require('../middlewares/auth');
const companyController = require('../controllers/company.controller');

const router = express.Router();

router.get('/companies', companyController.getCompanies);
router.get('/companies/:id', companyController.getCompanyById);
router.post('/companies', authenticateToken, validate(schemas.company), companyController.createCompany);
router.put('/companies/:id', authenticateToken, companyController.updateCompany);
router.delete('/companies/:id', authenticateToken, companyController.deleteCompany);

module.exports = router;
