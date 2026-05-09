const express = require('express');
const { validate, schemas } = require('../middlewares/validator');
const authenticateToken = require('../middlewares/auth');
const authController = require('../controllers/auth.controller');

const router = express.Router();

router.post('/authentications', validate(schemas.login), authController.login);
router.put('/authentications', validate(schemas.refresh), authController.refresh);
router.delete('/authentications', authenticateToken, validate(schemas.refresh), authController.logout);

module.exports = router;
