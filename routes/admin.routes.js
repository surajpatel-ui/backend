const express = require("express");
const router = express.Router();
const {
  adminLogin,
  getAdminDashboard,
} = require("../services/admin.services");

const protect = require("../middleware/authMiddleware");

// Login route
router.post("/login", adminLogin);

// Protected route
router.get("/dashboard", protect, getAdminDashboard);

module.exports = router;