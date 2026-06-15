const categoryModel =
require("../models/categoryModel");

console.log("CATEGORY MODEL:");
console.log(categoryModel);

const getAllCategories =
async (req, res) => {
  try {

    const categories =
      await categoryModel.getAllCategories();

    res.status(200).json({
      success: true,
      count: categories.length,
      data: categories
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  getAllCategories
};