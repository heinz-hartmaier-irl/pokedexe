const express = require('express');
const mongoose = require('mongoose');
const helmet = require("helmet")
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");
require('dotenv').config({ path: './props.env' });


const app = express();
const helloRouter = require('./routes/hello');
const userRouter = require('./routes/userRouteur');
const authRouter = require('./routes/authRouter');

//protection des headers de l'app
app.use(helmet())

// Middleware 
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Connexion à MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/td')
  .then(() => console.log('Connexion à MongoDB réussie !'))
  .catch((err) => console.log(err));

// Routes
app.use('/users', userRouter);
app.use('/hello', helloRouter);
app.use('/auth', authRouter);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

const options = {
  definition: {
    openapi: "3.1.0",
    info: {
      title: "MMI Express API with Swagger",
      version: "0.1.0",
      description: "TP de NodeJS. Apprentissage 05",
      license: {
        name: "MIT",
        url: "https://spdx.org/licenses/MIT.html",
      },
      contact: {
        name: "Author",
        url: "https://google.com",
        email: "info@email.com",
      },
    },
    servers: [
      {
        url: "http://localhost:3000",
      },
    ],
  },
  apis: ["./routes/*.js"], 
};

const specs = swaggerJsdoc(options);
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(specs, { explorer: true })
);

module.exports = app; 
