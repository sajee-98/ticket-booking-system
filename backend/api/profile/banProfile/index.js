import express from "express";
import { User } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";

const router = express.Router();

const adminRoles = ["admin", "super_admin"];

router.post("/", authenticateToken, async (req, res) => {
  try {
    const { user_id } = req.body;
    if (!user_id) return res.status(400).json({ error: "Missing user_id" });

    // Only admins or super_admins can ban users
    if (!adminRoles.includes(req.user.user_role)) {
      return res.status(403).json({ error: "Forbidden: Admins only" });
    }

    const user = await User.findByPk(user_id);
    if (!user) return res.status(404).json({ error: "User not found" });

    if (user.is_banned) {
      return res.status(400).json({ error: "User is already banned" });
    }

    // Prevent self-ban if more than one super_admin exists
    if (user_id == req.user.id && req.user.user_role === "super_admin") {
      const superAdminCount = await User.count({
        where: { user_role: "super_admin", is_banned: false },
      });
      if (superAdminCount > 1) {
        return res.status(400).json({
          error:
            "You cannot ban yourself while there is more than one super admin.",
        });
      }
      // If only one super_admin, allow self-ban (optional: you can block this too)
    } else if (user_id == req.user.id) {
      // Prevent self-ban for non-super_admins
      return res.status(400).json({ error: "You cannot ban yourself." });
    }

    // Admins and super_admins can ban anyone (including other admins/super_admins)
    user.is_banned = true;
    await user.save();

    res.json({ message: "User banned", user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
