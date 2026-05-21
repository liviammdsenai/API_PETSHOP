const db = require('../config/db');

exports.criar = async ({ nome_pet, tipo_pet, nome_dono, tel_contato }) => {
    const [result] = await db.promise().query(
      'INSERT INTO animais (nome_pet, tipo_pet, nome_dono, tel_contato) VALUES (?, ?, ?, ?)',
      [nome_pet, tipo_pet, nome_dono, tel_contato]
    );
    return result.insertId;
  };

  exports.buscarTodos = async () => {
    const [rows] = await db.promise().query('SELECT * FROM animais');
    return rows;
  };

  exports.atualizar = async (id, {nome_pet, tipo_pet, nome_dono, tel_contato}) => {
    await db.promise().query(
      'UPDATE animais SET nome_pet = ?, tipo_pet = ?, nome_dono = ?, tel_contato = ? WHERE id_pet = ?',
      [nome_pet, tipo_pet, nome_dono, tel_contato, id]
    );
  };

  exports.deletar = async (id) => {
    await db.promise().query(
      'DELETE FROM animais WHERE id_pet =?',
    [id] 
    );
  };