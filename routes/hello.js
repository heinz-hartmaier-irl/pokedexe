const express = require('express');
const router = express.Router();
const helloController = require('../controllers/hello.controller');

router.get('/', helloController.HelloWorld);
router.get('/hi/:name', helloController.Hi);

module.exports = router;
