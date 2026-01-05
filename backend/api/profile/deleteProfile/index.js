import express from "express";
import { User } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";

const router = express.Router();

const adminRoles = ["admin", "super_admin"];

router.delete("/", authenticateToken, async (req, res) => {
  try {
    const { user_id } = req.body;
    if (!user_id) return res.status(400).json({ error: "Missing user_id" });

    // Only admins or super_admins can delete users
    if (!adminRoles.includes(req.user.user_role)) {
      return res.status(403).json({ error: "Forbidden: Admins only" });
    }

    const user = await User.findByPk(user_id);
    if (!user) return res.status(404).json({ error: "User not found" });

    // Prevent self-delete
    if (user_id == req.user.id) {
      return res.status(400).json({ error: "You cannot delete yourself." });
    }

    // Prevent deleting the last super_admin
    if (user.user_role === "super_admin") {
      const superAdminCount = await User.count({
        where: { user_role: "super_admin", is_banned: false },
      });
      if (superAdminCount <= 1) {
        return res
          .status(400)
          .json({ error: "Cannot delete the last super admin." });
      }
    }

    // Hard delete (use with caution)
    await user.destroy();

    res.json({ message: "User deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
