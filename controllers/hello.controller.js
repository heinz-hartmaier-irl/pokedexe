const express = require('express');
const app = express();

exports.HelloWorld = (req, res) => {
    res.status(200).json({ message: 'Hello, World!' });
};

exports.Hi = (req, res) => {
    const name = req.params.name;
    const baseName = 'Mark';
    if (!name) {
        res.status(200).json({ message: `Hi ${baseName} !` });
    } else {
        res.status(200).json({ message: `Hi ${name}!` });
    }
};
