import express from "express";
import { Promo, PromoUserRole } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";

const router = express.Router();

const allowedRoles = ["admin", "super_admin", "event_manager"];

router.put("/", authenticateToken, async (req, res) => {
  try {
    const {
      promo_code,
      max_users,
      max_uses_per_user,
      available_user_roles,
      discount_percentage,
      start_date,
      end_date,
    } = req.body;

    if (!promo_code)
      return res.status(400).json({ error: "Missing promo_code" });

    // Only admin, super_admin, or event_manager can update
    if (!allowedRoles.includes(req.user.user_role)) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    const promo = await Promo.findOne({ where: { promo_code } });
    if (!promo) return res.status(404).json({ error: "Promo not found" });

    if (max_users !== undefined) promo.max_users = max_users;
    if (max_uses_per_user !== undefined)
      promo.max_uses_per_user = max_uses_per_user;
    if (discount_percentage !== undefined)
      promo.discount_percentage = discount_percentage;
    if (start_date !== undefined) promo.start_date = start_date;
    if (end_date !== undefined) promo.end_date = end_date;

    await promo.save();

    // Update PromoUserRole if available_user_roles is provided
    if (available_user_roles !== undefined) {
      // Remove old roles
      await PromoUserRole.destroy({ where: { promo_id: promo.id } });

      // Add new roles
      const roles = Array.isArray(available_user_roles)
        ? available_user_roles
        : String(available_user_roles).split(",");
      const promoUserRoles = roles.map((role) => ({
        promo_id: promo.id,
        user_role: role.trim(),
      }));
      await PromoUserRole.bulkCreate(promoUserRoles);
    }

    res.json({ message: "Promo updated successfully", promo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
