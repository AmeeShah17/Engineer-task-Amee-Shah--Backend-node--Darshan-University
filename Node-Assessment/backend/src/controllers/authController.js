const { getRepository } = require("typeorm");
const User = require("../entity/User");
const jwt = require("jsonwebtoken");
const { hashPassword, comparePassword } = require("../utils/hash");

exports.register = async (req, res) => {
  try {
    const repo = getRepository("User");

    const exists = await repo.findOne({ where: { email: req.body.email } });
    if (exists) return res.status(400).json({ message: "Email already exists" });

    const hashed = await hashPassword(req.body.password);

    const user = repo.create({ ...req.body, password: hashed });
    await repo.save(user);

    delete user.password;
    return res.status(201).json({ user });
  } catch (err) {
    return res.status(500).json({ message: "Register failed", error: err });
  }
};

exports.login = async (req, res) => {
  try {
    const repo = getRepository("User");
    const user = await repo.findOne({ where: { email: req.body.email } });

    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const match = await comparePassword(req.body.password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    delete user.password;
    return res.json({ token, user });
  } catch (err) {
    return res.status(500).json({ message: "Login failed", error: err });
  }
};
