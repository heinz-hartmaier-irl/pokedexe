const path = require('path');
const Person = require('../models/Person');
const PersonService = require('../services/person.service');

const personService = new PersonService(path.join(__dirname, '../images')); 

exports.HelloWorld = (req, res) => {
  res.status(200).json({ message: 'Hello, World!' });
};

exports.Hi = (req, res) => {
  const { name } = req.params;
  const baseName = 'Mark';
  res.status(200).json({ message: `Hi ${name || baseName}!` });
};

exports.CreatePeople = (req, res) => {
  const { name, age } = req.body;

  if (!name || !age) {
    return res.status(400).json({ message: 'name et age sont requis' });
  }

  const person = new Person(name, age);

  res.status(201).json({ person });
};

exports.showImage = (req, res) => {
  try {
    const imagePath = personService.resolveFromFileName('img.jpg');
    res.sendFile(imagePath);
  } catch (err) {
    res.status(404).json({ message: 'Fichier introuvable' });
  }
};


exports.getImageByFilename = (req, res) => {
  const { filename } = req.query;
  
  if (!filename) return res.status(400).json({ message: 'filename est requis' });

  try {
    const filePath = personService.resolveFromFileName(filename);
    res.sendFile(filePath);
  } catch (err) {
    res.status(404).json({ message: 'Fichier introuvable' });
  }
};
