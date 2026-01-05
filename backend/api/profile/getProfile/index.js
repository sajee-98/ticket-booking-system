import express from "express";
import { User } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";

const router = express.Router();

router.get("/", authenticateToken, async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password", "identity_number"] }, // Exclude more if needed
    });
    if (!user) return res.status(404).json({ error: "User not found" });

    if (user.is_banned) {
      return res.status(403).json({ error: "User is banned" });
    }

    res.json({ user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
