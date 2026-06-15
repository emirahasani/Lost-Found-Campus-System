const db = require("../config/db");

const getAllUsers = async () => {
  const [rows] = await db.query(
    "SELECT user_id, first_name, last_name, email, role, status FROM users"
  );

  return rows;
};

module.exports = {
  getAllUsers
};