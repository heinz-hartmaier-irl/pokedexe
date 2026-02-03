const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/', userController.createUser);
router.get('/id/:id', userController.getUserById);
router.get('/email/:email', userController.getUserByEmail);
router.put('/id/:id', userController.updateUserById);
router.delete('/id/:id', userController.deleteUserById);

module.exports = router;