const express = require('express');
const cors = require('cors');

const animalRoutes = require('./routes/animalRoutes');
const agendamentoRoutes = require('./routes/agendamentoRoutes');
const doacaoRoutes = require('./routes/doacaoRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Rotas principais da API
app.use('/animais', animalRoutes);
app.use('/agendamentos', agendamentoRoutes);
app.use('/doacoes', doacaoRoutes);

module.exports = app;