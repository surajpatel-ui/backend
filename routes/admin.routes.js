const express = require("express");
const router = express.Router();
const {
  adminLogin,
  getAdminDashboard,
  forgotPassword,
  resetPassword,
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} = require("../services/admin.services");

const protect = require("../middleware/authMiddleware");

// Login route
router.post("/login", adminLogin);

// Forgot Password routes
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

// Protected route
router.get("/dashboard", protect, getAdminDashboard);

// User Management Routes (Protected)
router.get("/users", protect, getAllUsers);
router.get("/users/:id", protect, getUserById);
router.post("/create-user", protect, createUser);
router.put("/edit-user/:id", protect, updateUser);
router.delete("/delete-user/:id", protect, deleteUser);

module.exports = router;
