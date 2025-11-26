const authController = require('../src/controller/auth.controller');
const {Router} = require('express');
const router = Router();




router.post('/register', authController.register);
router.post('/login', authController.login);

module.exports = router;