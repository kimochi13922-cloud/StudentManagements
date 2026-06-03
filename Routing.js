const express = require('express');
const path = require('path');
const router = express.Router();

router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

router.get('/view.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'view.html'));
});

router.get('/add.html', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'add.html'));
});

module.exports = router;
