const db = require('../database');

/**
 * Lista todos os agendamentos
 */
exports.listar = async () => {
  const [rows] = await db.query(`
    SELECT 
      a.id,
      a.nome_usuario,
      a.email,
      a.telefone,
      a.data_visita,
      an.nome AS animal_nome
    FROM agendamentos a
    LEFT JOIN animais an ON an.id = a.animal_id
  `);

  return rows;
};

/**
 * Cria um novo agendamento
 */
exports.criar = async ({ nome_usuario, email, telefone, data_visita, animal_id }) => {
  const sql = `
    INSERT INTO agendamentos
    (nome_usuario, email, telefone, data_visita, animal_id)
    VALUES (?, ?, ?, ?, ?)
  `;

  await db.query(sql, [
    nome_usuario,
    email,
    telefone,
    data_visita,
    animal_id,
  ]);
};

