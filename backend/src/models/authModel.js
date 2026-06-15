const db = require("../config/db");

const findUserByEmail = async (email) => {
  const [rows] = await db.query(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  return rows[0];
};

const createUser = async (
  first_name,
  last_name,
  email,
  password
) => {

  const [result] = await db.query(
    `
    INSERT INTO users
    (
      first_name,
      last_name,
      email,
      password
    )
    VALUES (?, ?, ?, ?)
    `,
    [
      first_name,
      last_name,
      email,
      password
    ]
  );

  return result;
};

module.exports = {
  findUserByEmail,
  createUser
};