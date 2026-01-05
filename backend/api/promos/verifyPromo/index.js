import express from "express";
import { Promo, PromoUserRole } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";

const router = express.Router();

router.post("/", authenticateToken, async (req, res) => {
  try {
    const { event_id, promo_code } = req.body;
    if (!event_id || !promo_code) {
      return res.status(400).json({ error: "Invalid promo code or expired" });
    }

    const promo = await Promo.findOne({ where: { event_id, promo_code } });
    if (!promo)
      return res.status(400).json({ error: "Invalid promo code or expired" });

    const now = new Date();
    if (now < new Date(promo.start_date) || now > new Date(promo.end_date)) {
      return res.status(400).json({ error: "Invalid promo code or expired" });
    }

    // Check user role in PromoUserRole table
    const promoRole = await PromoUserRole.findOne({
      where: {
        promo_id: promo.id,
        user_role: req.user.user_role,
      },
    });
    if (!promoRole) {
      return res
        .status(403)
        .json({ error: "Promo code not available for your user role" });
    }

    // TODO: Check max_users usage if want to track usage

    res.json({
      valid: true,
      discount_percentage: promo.discount_percentage,
      message: "Promo code is valid",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
