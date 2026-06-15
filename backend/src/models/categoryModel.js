const db = require("../config/db");

console.log("CATEGORY MODEL FILE LOADED");

const getAllCategories = async () => {

  const [rows] = await db.query(`
    SELECT
      category_id,
      name,
      description
    FROM categories
    ORDER BY name ASC
  `);

  return rows;
};

module.exports = {
  getAllCategories
};