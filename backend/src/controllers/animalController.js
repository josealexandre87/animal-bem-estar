const Animal = require('../models/Animal');

exports.listarAnimais = async (req, res) => {
  try {
    const animais = await Animal.listar();
    res.json(animais);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: 'Erro ao listar animais' });
  }
};

