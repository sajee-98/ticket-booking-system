import express from "express";
import bcrypt from "bcryptjs";
import User from "../../database/models/User.js";
import { generateToken } from "../utils/auth.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    // Example backend logic
    const { identifier, password } = req.body;
    const user = await User.findOne({
      where: identifier.includes("@")
        ? { email: identifier }
        : { username: identifier },
    });
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    // Check if banned
    if (user.is_banned) {
      return res.status(403).json({ error: "Account is banned" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ error: "Invalid credentials" });

    const token = generateToken(user);
    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        user_role: user.user_role,
        is_banned: user.is_banned,
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
