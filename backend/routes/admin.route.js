const {Router} = require('express');
const router = Router();

const adminController = require('../src/controller/admin.controller');
const { isLoggedIn } = require('../utils/middlewares/auth.middleware');

router.post('/create', isLoggedIn, adminController.create);
router.put('/update/:id',isLoggedIn, adminController.update);
router.delete('/remove/:id',isLoggedIn, adminController.remove);
router.get('/find',isLoggedIn, adminController.find);
router.get('/find/:id',isLoggedIn, adminController.findById);

module.exports = router;
