// src/routes/users.js
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { listUsers, getUserDetails, getMe, updateUser, deleteUser } = require("../controllers/userController");

// GET: list users or filtered results (Admin or Staff depending on rules)
router.get("/", authMiddleware, listUsers);

// GET: current user
router.get("/me", authMiddleware, getMe);

// GET: user by id (Admin or owner)
router.get("/:id", authMiddleware, getUserDetails);

// PUT: update user (owner or admin)
router.put("/:id", authMiddleware, updateUser);

// DELETE: admin only
router.delete("/:id", authMiddleware, deleteUser);

module.exports = router;
