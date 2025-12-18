import { query } from "../config/db.js";

export const findByEmail = async (email) => {
  const rows = await query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0] || null;
};

export const createUser = async ({ name, email, passwordHash, role }) => {
  const result = await query(
    "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
    [name, email, passwordHash, role]
  );
  return { id: result.insertId, name, email, role };
};


