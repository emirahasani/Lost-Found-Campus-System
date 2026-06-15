const itemModel = require("../models/itemModel");

const createItem = async (req, res) => {
  try {

    const {
      title,
      description,
      type,
      location,
      date_lost_found,
      category_id
    } = req.body;

    if (
      !title ||
      !description ||
      !type ||
      !location ||
      !date_lost_found ||
      !category_id
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    await itemModel.createItem(
      title,
      description,
      type,
      location,
      date_lost_found,
      category_id,
      req.user.user_id
    );

    res.status(201).json({
      success: true,
      message: "Item created successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const getAllItems = async (req, res) => {
  try {

    const items =
      await itemModel.getAllItems();

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const getItemById = async (req, res) => {
  try {

    const item =
      await itemModel.getItemById(
        req.params.id
      );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    res.status(200).json({
      success: true,
      data: item
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const getMyItems = async (req, res) => {
  try {

    const items =
      await itemModel.getItemsByUserId(
        req.user.user_id
      );

    res.status(200).json({
      success: true,
      count: items.length,
      data: items
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const updateItem = async (req, res) => {
  try {

    const item =
      await itemModel.getItemById(
        req.params.id
      );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    if (
      item.user_id !== req.user.user_id
    ) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own items"
      });
    }

    const {
      title,
      description,
      location
    } = req.body;

    await itemModel.updateItem(
      req.params.id,
      title,
      description,
      location
    );

    res.status(200).json({
      success: true,
      message: "Item updated successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const deleteItem = async (req, res) => {
  try {

    const item =
      await itemModel.getItemById(
        req.params.id
      );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    if (
  item.user_id !== req.user.user_id &&
  req.user.role !== "admin"
) {
  return res.status(403).json({
    success: false,
    message: "You can only delete your own items"
  });
}

    await itemModel.deleteItem(
      req.params.id
    );

    res.status(200).json({
      success: true,
      message: "Item deleted successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


const updateItemStatus = async (req, res) => {
  try {

    if (req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin access only"
      });
    }

    const {
      status
    } = req.body;

    const allowedStatuses = [
      "pending",
      "approved",
      "claimed",
      "rejected"
    ];

    if (
      !allowedStatuses.includes(status)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid status"
      });
    }

    const item =
      await itemModel.getItemById(
        req.params.id
      );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    await itemModel.updateItemStatus(
      req.params.id,
      status
    );

    res.status(200).json({
      success: true,
      message: "Status updated successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  getMyItems,
  updateItem,
  updateItemStatus,
  deleteItem
};