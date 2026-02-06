const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');

router.get('/users', UserController.apiGetAll);
router.get('/users/:id', UserController.apiGetById);

module.exports = router;
