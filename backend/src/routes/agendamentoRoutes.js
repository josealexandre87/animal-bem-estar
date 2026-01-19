const express = require("express");
const router = express.Router();

const agendamentoController = require("../controllers/agendamentoController");

// LISTAR
router.get("/", agendamentoController.listarAgendamentos);

// CRIAR
router.post("/", agendamentoController.criarAgendamento);

module.exports = router;


