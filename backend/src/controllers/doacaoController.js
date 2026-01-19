const db = require('../database');

exports.criar = (req, res) => {
  const { nome, email, valor } = req.body;

  const sql = `
    INSERT INTO doacoes (nome_usuario, email, valor)
    VALUES (?, ?, ?)
  `;

  db.query(sql, [nome, email, valor], (err) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ erro: 'Erro ao registrar doação' });
    }

    res.status(201).json({
      mensagem: 'Doação registrada com sucesso'
    });
  });
};


