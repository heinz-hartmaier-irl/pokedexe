const express =require('express');
const app = express();
const port = 3000;
const helloRouter = require('./routes/hello')

app.use('/hello', helloRouter);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});

// Format middleware accepté par l'application
app.use(express.urlencoded({ extended: true }));
app.use(express.json());