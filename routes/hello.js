const express = require('express');
const router = express.Router();
const helloController = require('../controllers/hello.controller');

router.get('/', helloController.HelloWorld);
router.get('/hi/:name', helloController.Hi);

router.get('/image', helloController.showImage);

router.post('/person', helloController.CreatePeople);

router.get('/imgfilename', helloController.getImageByFilename);

module.exports = router;
