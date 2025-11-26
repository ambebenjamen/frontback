const {Router} = require('express');
const router = Router();

const blogController = require('../src/controller/blog.controller');

router.get('/find', blogController.find);
router.get('/find/:id', blogController.findById);



module.exports = router;