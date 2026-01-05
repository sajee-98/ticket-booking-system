import express from "express";
import { User } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";

const router = express.Router();

const adminRoles = ["admin", "super_admin"];

router.post("/", authenticateToken, async (req, res) => {
  try {
    const { user_id } = req.body;
    if (!user_id) return res.status(400).json({ error: "Missing user_id" });

    // Only admin or super_admin can unban
    if (!adminRoles.includes(req.user.user_role)) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    // Prevent self-unban (optional)
    if (user_id == req.user.id) {
      return res.status(400).json({ error: "You cannot unban yourself." });
    }

    const user = await User.findByPk(user_id);
    if (!user) return res.status(404).json({ error: "Profile not found" });

    if (!user.is_banned) {
      return res.status(400).json({ error: "User is not banned." });
    }

    // Admins cannot unban other admins or super_admins
    if (
      req.user.user_role === "admin" &&
      (user.user_role === "admin" || user.user_role === "super_admin")
    ) {
      return res
        .status(403)
        .json({ error: "Admins cannot unban other admins or super admins." });
    }

    user.is_banned = false;
    await user.save();

    res.json({ message: "Profile unbanned successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
