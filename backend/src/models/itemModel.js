const db = require("../config/db");

const createItem = async (
  title,
  description,
  type,
  location,
  date_lost_found,
  category_id,
  user_id
) => {

  const [result] = await db.query(
    `
    INSERT INTO items
    (
      title,
      description,
      type,
      location,
      date_lost_found,
      category_id,
      user_id
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
    [
      title,
      description,
      type,
      location,
      date_lost_found,
      category_id,
      user_id
    ]
  );

  return result;
};

const getAllItems = async () => {

  const [rows] = await db.query(`
    SELECT
      item_id,
      title,
      description,
      type,
      status,
      location,
      date_lost_found,
      category_id,
      user_id,
      created_at
    FROM items
    ORDER BY created_at DESC
  `);

  return rows;
};

const getItemById = async (itemId) => {

  const [rows] = await db.query(
    `
    SELECT
      item_id,
      title,
      description,
      type,
      status,
      location,
      date_lost_found,
      category_id,
      user_id,
      created_at
    FROM items
    WHERE item_id = ?
    `,
    [itemId]
  );

  return rows[0];
};

const getItemsByUserId = async (userId) => {

  const [rows] = await db.query(
    `
    SELECT
      item_id,
      title,
      description,
      type,
      status,
      location,
      date_lost_found,
      category_id,
      user_id,
      created_at
    FROM items
    WHERE user_id = ?
    ORDER BY created_at DESC
    `,
    [userId]
  );

  return rows;
};

const updateItem = async (
  itemId,
  title,
  description,
  location
) => {

  const [result] = await db.query(
    `
    UPDATE items
    SET
      title = ?,
      description = ?,
      location = ?
    WHERE item_id = ?
    `,
    [
      title,
      description,
      location,
      itemId
    ]
  );

  return result;
};

const updateItemStatus = async (
  itemId,
  status
) => {

  const [result] = await db.query(
    `
    UPDATE items
    SET status = ?
    WHERE item_id = ?
    `,
    [
      status,
      itemId
    ]
  );

  return result;
};

const deleteItem = async (itemId) => {

  const [result] = await db.query(
    `
    DELETE FROM items
    WHERE item_id = ?
    `,
    [itemId]
  );

  return result;
};

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  getItemsByUserId,
  updateItem,
  updateItemStatus,
  deleteItem
};