import express from "express";
import { Promo, PromoUserRole } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";

const router = express.Router();

// Get all promos (optionally only valid ones)
router.get("/all", authenticateToken, async (req, res) => {
  try {
    const promos = await Promo.findAll({
      attributes: { exclude: ["createdAt", "updatedAt"] },
      include: [
        {
          model: PromoUserRole,
          attributes: ["user_role"],
        },
      ],
    });
    // Format roles as array
    const formattedPromos = promos.map((promo) => ({
      ...promo.toJSON(),
      available_user_roles: promo.PromoUserRoles.map((r) => r.user_role),
    }));
    return res.status(200).json({ promos: formattedPromos });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get specific promo by code
router.get("/:promoCode", authenticateToken, async (req, res) => {
  try {
    const { promoCode } = req.params;
    if (!promoCode) {
      return res.status(400).json({ error: "Promo code is required" });
    }

    const promo = await Promo.findOne({
      where: { promo_code: promoCode },
      attributes: { exclude: ["createdAt", "updatedAt"] },
      include: [
        {
          model: PromoUserRole,
          attributes: ["user_role"],
        },
      ],
    });

    if (!promo) {
      return res.status(404).json({ error: "Promo code not found" });
    }

    const now = new Date();
    if (promo.end_date < now) {
      return res.status(400).json({ error: "Promo code has expired" });
    }
    if (promo.start_date > now) {
      return res.status(400).json({ error: "Promo code is not yet valid" });
    }

    // Format roles as array
    const promoObj = promo.toJSON();
    promoObj.available_user_roles = promo.PromoUserRoles.map(
      (r) => r.user_role,
    );

    return res.status(200).json({ promo: promoObj });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
