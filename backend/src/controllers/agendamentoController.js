const Agendamento = require("../models/Agendamento");

/**
 * GET /agendamentos
 */
exports.listarAgendamentos = async (req, res) => {
  try {
    const agendamentos = await Agendamento.listar();
    res.json(agendamentos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ erro: "Erro ao listar agendamentos" });
  }
};

/**
 * POST /agendamentos
 */
exports.criarAgendamento = async (req, res) => {
  try {
    const {
      nome_usuario,
      email,
      telefone,
      data_visita,
      animal_id
    } = req.body;

    if (!nome_usuario || !email || !data_visita || !animal_id) {
      return res.status(400).json({
        erro: "Dados obrigatórios não informados",
      });
    }

    await Agendamento.criar({
      nome_usuario,
      email,
      telefone,
      data_visita,
      animal_id,
    });

    return res.status(201).json({
      message: "Agendamento criado com sucesso",
    });
  } catch (error) {
    console.error("ERRO AO CRIAR AGENDAMENTO:", error);
    return res.status(500).json({
      erro: "Erro ao criar agendamento",
    });
  }
};
