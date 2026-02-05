const express = require('express');
const router = express.Router();
const helloController = require('../controllers/hello.controller');

/**
 * @swagger
 * components:
 *   schemas:
 *     Person:
 *       type: object
 *       required:
 *         - age
 *         - name
 *       properties:
 *         name:
 *           type: string
 *           description: Person's name
 *         age:
 *           type: integer
 *           description: Person's age
 *       example:
 *         name: Reno Jackson
 *         age: 65
 */

/**
 * @swagger
 * /hello/person:
 *   post:
 *     summary: Create a new person
 *     tags: [Person]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Person'
 *     responses:
 *       201:
 *         description: Person created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Person'
 *       500:
 *         description: Some server error
 */

router.get('/', helloController.HelloWorld);
router.get('/hi/:name', helloController.Hi);
router.get('/image', helloController.showImage);
router.post('/person', helloController.CreatePeople);
router.get('/imgfilename', helloController.getImageByFilename);

module.exports = router;
