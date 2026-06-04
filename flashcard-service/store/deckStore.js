const { Pool } = require('pg');
const config = require('../config');

const pool = new Pool(config.DB);

const init = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS decks (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      cards JSONB DEFAULT '[]'
    )
  `);
  console.log('Database initialized: decks table ready');
};

const findAll = async () => {
  const result = await pool.query('SELECT * FROM decks ORDER BY id');
  return result.rows;
};

const findById = async (id) => {
  const result = await pool.query('SELECT * FROM decks WHERE id = $1', [id]);
  return result.rows[0] || null;
};

const create = async (name, cards = []) => {
  const result = await pool.query(
    'INSERT INTO decks (name, cards) VALUES ($1, $2) RETURNING *',
    [name, JSON.stringify(cards)]
  );
  return result.rows[0];
};

const update = async (id, name, cards) => {
  const result = await pool.query(
    'UPDATE decks SET name = $1, cards = $2 WHERE id = $3 RETURNING *',
    [name, JSON.stringify(cards), id]
  );
  return result.rows[0] || null;
};

const remove = async (id) => {
  const result = await pool.query('DELETE FROM decks WHERE id = $1 RETURNING *', [id]);
  return result.rowCount > 0;
};

module.exports = { init, findAll, findById, create, update, remove };
