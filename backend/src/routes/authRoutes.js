const express = require("express");

const router = express.Router();

const authController = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.post(
  "/register",
  authController.register
);

router.post(
  "/login",
  authController.login
);

router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Auth route working"
  });
});

router.get(
  "/profile",
  authMiddleware,
  (req, res) => {

    res.status(200).json({
      success: true,
      user: req.user
    });

  }
);

module.exports = router;