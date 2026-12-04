// repositories/userRepository.js
const { query } = require("../config/database");

exports.findAll = async ({ limit, offset, sort }) => {
  const sql = `SELECT id, email, name, role, created_at
               FROM users
               ORDER BY ${sort}
               LIMIT $1 OFFSET $2`;
  const { rows } = await query(sql, [limit, offset]);
  const { rowCount } = await query("SELECT COUNT(*) FROM users");
  return { data: rows, total: parseInt(rowCount) };
};

exports.findById = async (id) => {
  const { rows } = await query("SELECT * FROM users WHERE id = $1", [id]);
  return rows[0] || null;
};

exports.findByEmail = async (email) => {
  const { rows } = await query("SELECT * FROM users WHERE email = $1", [email]);
  return rows[0] || null;
};

exports.create = async ({ email, password, name, role }) => {
  const { rows } = await query(
    `INSERT INTO users (email, password, name, role)
     VALUES ($1, $2, $3, $4) RETURNING id, email, name, role, created_at`,
    [email, password, name, role || "user"],
  );
  return rows[0];
};

exports.update = async (id, fields) => {
  const setClauses = [];
  const values = [];
  let idx = 1;

  for (const [key, value] of Object.entries(fields)) {
    setClauses.push(`${key} = $${idx}`);
    values.push(value);
    idx++;
  }

  values.push(id);
  const sql = `UPDATE users SET ${setClauses.join(", ")} WHERE id = $${idx}
               RETURNING id, email, name, role, created_at`;
  const { rows } = await query(sql, values);
  return rows[0] || null;
};

exports.remove = async (id) => {
  const { rowCount } = await query("DELETE FROM users WHERE id = $1", [id]);
  return rowCount > 0;
};
