const express = require('express');
const { validate, schemas } = require('../middlewares/validator');
const userController = require('../controllers/user.controller');

const router = express.Router();

router.post('/users', validate(schemas.userRegister), userController.register);
router.get('/users/:id', userController.getUserById);

module.exports = router;
