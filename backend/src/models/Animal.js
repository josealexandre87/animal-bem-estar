const db = require('../database');

exports.listar = async () => {
  const [rows] = await db.query('SELECT * FROM animais');
  return rows;
};

