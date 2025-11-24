// src/controllers/userController.js
// Handles listing, detail, update, delete. Implements independent search (q) and country filter.
// Admin: can use q (search) OR country (filter) or none (get all).
// Non-admin: if country provided -> return users in that country; otherwise show only own details (for dashboard landing).

const { getRepository } = require("typeorm");

// List users (Admin or Staff with limited access)
// Query behavior:
//  - If requester.role === 'Admin':
//      - if q provided -> search (name/email) and IGNORE country
//      - else if country provided -> filter by country
//      - else -> return all users
//  - else (non-admin):
//      - if country provided -> return users in that country
//      - else -> return only the currently logged-in user's basic details
async function listUsers(req, res) {
  try {
    const requester = req.user;
    const repo = getRepository("User");
    const { q, country } = req.query;

    // Admin behavior
    if (requester && requester.role === "Admin") {
      // If search query present -> search by name OR email (case-insensitive), ignore country
      if (q) {
        const qLower = `%${q.toLowerCase()}%`;
        const users = await repo
          .createQueryBuilder("user")
          .where("(LOWER(user.name) LIKE :q OR LOWER(user.email) LIKE :q)", { q: qLower })
          .orderBy("user.id", "DESC")
          .getMany();

        const safe = users.map(u => { const { password, ...rest } = u; return rest; });
        return res.json({ total: safe.length, users: safe });
      }

      // If country provided (and no q) -> filter by country
      if (country) {
        const users = await repo.find({
          where: { country },
          order: { id: "DESC" }
        });
        const safe = users.map(u => { const { password, ...rest } = u; return rest; });
        return res.json({ total: safe.length, users: safe });
      }

      // No q and no country -> return all users
      const users = await repo.find({ order: { id: "DESC" } });
      const safe = users.map(u => { const { password, ...rest } = u; return rest; });
      return res.json({ total: safe.length, users: safe });
    }

    // Non-admin behavior
    // If country provided -> allow filtering by country (return users in that country)
    if (country) {
      const users = await repo.find({
        where: { country },
        order: { id: "DESC" }
      });
      const safe = users.map(u => { const { password, ...rest } = u; return rest; });
      return res.json({ total: safe.length, users: safe });
    }

    // Otherwise, return only the requesting user's details
    const myUser = await repo.findOne({ where: { id: requester.id } });
    if (!myUser) return res.status(404).json({ message: "User not found" });
    const { password, ...me } = myUser;
    return res.json({ total: 1, users: [me] });
  } catch (err) {
    console.error("List users error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}

async function getUserDetails(req, res) {
  try {
    const requester = req.user;
    const repo = getRepository("User");
    const userId = Number(req.params.id);

    if (!userId) return res.status(400).json({ message: "Invalid user id" });

    const user = await repo.findOne({ where: { id: userId } });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Only admin or owner can view other users' details
    if (requester.role !== "Admin" && requester.id !== userId) return res.status(403).json({ message: "Not authorized" });

    const { password, ...rest } = user;
    return res.json({ user: rest });
  } catch (err) {
    console.error("Get user details error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}

// GET current user details - /api/users/me
async function getMe(req, res) {
  try {
    const requester = req.user;
    const repo = getRepository("User");
    const user = await repo.findOne({ where: { id: requester.id } });
    if (!user) return res.status(404).json({ message: "User not found" });
    const { password, ...rest } = user;
    return res.json({ user: rest });
  } catch (err) {
    console.error("Get me error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}

const { hashPassword } = require("../utils/hash");
async function updateUser(req, res) {
  try {
    const requester = req.user;
    const repo = getRepository("User");
    const userId = Number(req.params.id);
    if (!userId) return res.status(400).json({ message: "Invalid user id" });

    const user = await repo.findOne({ where: { id: userId } });
    if (!user) return res.status(404).json({ message: "User not found" });

    // Only admin or owner
    if (requester.role !== "Admin" && requester.id !== userId) return res.status(403).json({ message: "Not authorized" });

    const payload = req.body || {};

    if (payload.email && payload.email.toLowerCase() !== user.email) {
      const existing = await repo.findOne({ where: { email: payload.email.toLowerCase() } });
      if (existing) return res.status(400).json({ message: "Email already in use" });
      user.email = payload.email.toLowerCase();
    }

    if (payload.name) user.name = payload.name;
    if (payload.phone !== undefined) user.phone = payload.phone;
    if (payload.city !== undefined) user.city = payload.city;
    if (payload.country !== undefined) user.country = payload.country;

    if (payload.role && requester.role === "Admin") {
      if (!["Admin", "Staff"].includes(payload.role)) return res.status(400).json({ message: "Invalid role" });
      user.role = payload.role;
    }

    if (payload.password) {
      user.password = await hashPassword(payload.password);
    }

    const saved = await repo.save(user);
    const { password, ...rest } = saved;
    return res.json({ message: "User updated", user: rest });
  } catch (err) {
    console.error("Update user error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}

async function deleteUser(req, res) {
  try {
    const requester = req.user;
    if (!requester || requester.role !== "Admin") return res.status(403).json({ message: "Only Admin can delete users" });

    const repo = getRepository("User");
    const userId = Number(req.params.id);
    if (!userId) return res.status(400).json({ message: "Invalid user id" });

    const user = await repo.findOne({ where: { id: userId } });
    if (!user) return res.status(404).json({ message: "User not found" });

    await repo.remove(user);
    return res.json({ message: "User deleted" });
  } catch (err) {
    console.error("Delete user error:", err);
    return res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = { listUsers, getUserDetails, getMe, updateUser, deleteUser };
