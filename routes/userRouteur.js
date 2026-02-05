const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

const authM = require('../middleware/auth.middleware');



router.post('/', userController.createUser);
router.get('/id/:id', userController.getUserById);
router.get('/email/:email', userController.getUserByEmail);
router.put('/id/:id', userController.updateUserById);
router.delete('/id/:id', userController.deleteUserById);

router.get('/checkUser', authM, (req, res) => {
  res.status(204).send();
});

router.get('/:field', authM, userController.getUser);


module.exports = router;