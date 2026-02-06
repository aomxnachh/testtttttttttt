const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');

router.get('/', UserController.index);

router.get('/create', UserController.showCreateForm);

router.post('/', UserController.create);

router.get('/:id', UserController.show);

router.get('/:id/edit', UserController.showEditForm);

router.post('/:id/update', UserController.update);

router.post('/:id/delete', UserController.delete);

module.exports = router;
