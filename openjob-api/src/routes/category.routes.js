const express = require('express');
const { validate, schemas } = require('../middlewares/validator');
const authenticateToken = require('../middlewares/auth');
const categoryController = require('../controllers/category.controller');

const router = express.Router();

router.get('/categories', categoryController.getCategories);
router.get('/categories/:id', categoryController.getCategoryById);
router.post('/categories', authenticateToken, validate(schemas.category), categoryController.createCategory);
router.put('/categories/:id', authenticateToken, categoryController.updateCategory);
router.delete('/categories/:id', authenticateToken, categoryController.deleteCategory);

module.exports = router;
