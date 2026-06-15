const express = require("express");
const cors = require("cors");
require("dotenv").config();

const db = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const itemRoutes = require("./routes/itemRoutes");
const categoryRoutes = require("./routes/categoryRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
  try {

    const [rows] = await db.query(
      "SELECT 1 AS test"
    );

    res.status(200).json({
      success: true,
      message: "Lost & Found Campus API Running",
      database: rows
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      error: error.message
    });

  }
});

app.use("/api/users", userRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/items", itemRoutes);

app.use("/api/categories", categoryRoutes);

module.exports = app;