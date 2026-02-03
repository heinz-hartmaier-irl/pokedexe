const express =require('express');
const app = express();
const port = 3000;
const helloRouter = require('./routes/hello')
const userRouter = require('./routes/userRouteur')
require('dotenv').config({ path: './props.env' });
const mongoose = require('mongoose');

// Format middleware accepté par l'application
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/td')
.then(() => console.log('Connexion à MongoDB réussie !'))
.catch((err) => console.log(err));

//Juste là pour le test du .env
// console.log(process.env.IMGPATH);

app.use('/users', userRouter)
app.use('/hello', helloRouter);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
