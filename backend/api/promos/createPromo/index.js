import express from "express";
import { Promo, PromoUserRole } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";

const router = express.Router();

const allowedRoles = ["admin", "super_admin", "event_manager"];

router.post("/", authenticateToken, async (req, res) => {
  try {
    const {
      event_id,
      promo_code,
      discount_percentage,
      start_date,
      end_date,
      available_user_roles,
      max_users,
      max_uses_per_user,
    } = req.body;

    // Only admin, super_admin, or event_manager can create
    if (!allowedRoles.includes(req.user.user_role)) {
      return res.status(403).json({ error: "Insufficient permissions" });
    }

    // Validate input
    if (
      !event_id ||
      !promo_code ||
      discount_percentage == null ||
      !start_date ||
      !end_date ||
      !available_user_roles ||
      max_users == null ||
      max_uses_per_user == null
    ) {
      return res.status(400).json({ error: "Invalid input" });
    }

    if (
      isNaN(discount_percentage) ||
      discount_percentage < 0 ||
      discount_percentage > 100
    ) {
      return res.status(400).json({ error: "Discount must be 0-100" });
    }

    if (isNaN(max_users) || max_users < 1) {
      return res.status(400).json({ error: "max_users must be at least 1" });
    }

    if (isNaN(max_uses_per_user) || max_uses_per_user < 1) {
      return res
        .status(400)
        .json({ error: "max_uses_per_user must be at least 1" });
    }

    const start = new Date(start_date);
    const end = new Date(end_date);
    if (isNaN(start.getTime()) || isNaN(end.getTime()) || end <= start) {
      return res.status(400).json({ error: "Invalid start or end date" });
    }

    // Check if promo code already exists
    const exists = await Promo.findOne({ where: { promo_code } });
    if (exists)
      return res.status(400).json({ error: "Promo code already exists" });

    // Create promo
    const promo = await Promo.create({
      event_id,
      promo_code,
      discount_percentage,
      start_date: start,
      end_date: end,
      max_users,
      max_uses_per_user,
    });

    // Create PromoUserRole entries
    const roles = Array.isArray(available_user_roles)
      ? available_user_roles
      : String(available_user_roles).split(",");
    const promoUserRoles = roles.map((role) => ({
      promo_id: promo.id,
      user_role: role.trim(),
    }));
    await PromoUserRole.bulkCreate(promoUserRoles);

    res.status(201).json({ message: "Promo code created successfully", promo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
