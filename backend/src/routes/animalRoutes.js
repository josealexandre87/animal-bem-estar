const express = require('express');
const router = express.Router();

const animalController = require('../controllers/animalController');

// GET /animais
router.get('/', animalController.listarAnimais);

module.exports = router;