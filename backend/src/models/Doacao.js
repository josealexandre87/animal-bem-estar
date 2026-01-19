const db = require('../database');

const Doacao = {
  async criar({ nome, email, valor }) {
    const sql = `
      INSERT INTO doacoes (nome_usuario, email, valor)
      VALUES (?, ?, ?)
    `;

    await db.query(sql, [nome, email, valor]);
  }
};

module.exports = Doacao;

