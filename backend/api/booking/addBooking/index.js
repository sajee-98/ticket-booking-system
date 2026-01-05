import express from "express";
import {
  Event,
  Booking,
  Promo,
  PromoUserRole,
} from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";
import sequelize from "../../database/db.js";

const router = express.Router();

router.post("/", authenticateToken, async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { event_id, ticket_count, promo_code } = req.body;
    if (!event_id || !ticket_count) {
      return res
        .status(400)
        .json({ error: "Missing event_id or ticket_count" });
    }

    // Lock the event row for update to prevent race conditions
    const event = await Event.findOne({
      where: { event_id },
      transaction: t,
      lock: t.LOCK.UPDATE,
    });
    if (!event) {
      await t.rollback();
      return res.status(404).json({ error: "Event not found" });
    }

    if (event.tickets_left < ticket_count) {
      await t.rollback();
      return res.status(400).json({ error: "Not enough tickets available" });
    }

    let discount_applied = 0;
    let promoUsed = null;

    if (promo_code) {
      const promo = await Promo.findOne({
        where: { event_id, promo_code },
        transaction: t,
      });
      if (!promo) {
        await t.rollback();
        return res.status(400).json({ error: "Invalid promo code" });
      }

      const now = new Date();
      if (now < new Date(promo.start_date) || now > new Date(promo.end_date)) {
        await t.rollback();
        return res.status(400).json({ error: "Promo code expired" });
      }

      // Check user role in PromoUserRole table
      const promoRole = await PromoUserRole.findOne({
        where: {
          promo_id: promo.id,
          user_role: req.user.user_role,
        },
        transaction: t,
      });
      if (!promoRole) {
        await t.rollback();
        return res
          .status(403)
          .json({ error: "Promo code not available for your user role" });
      }

      // Count total uses of this promo code for this event
      const totalPromoUses = await Booking.count({
        where: { promo_code, event_id },
        transaction: t,
      });
      if (totalPromoUses >= promo.max_users) {
        await t.rollback();
        return res
          .status(400)
          .json({ error: "Promo code usage limit reached" });
      }

      // Count uses by this user
      const userPromoUses = await Booking.count({
        where: { promo_code, user_id: req.user.id, event_id },
        transaction: t,
      });
      if (userPromoUses >= promo.max_uses_per_user) {
        await t.rollback();
        return res.status(400).json({
          error: "You have reached the usage limit for this promo code",
        });
      }

      discount_applied =
        (event.ticket_price * ticket_count * promo.discount_percentage) / 100;
      promoUsed = promo_code;
    }

    const total_amount = event.ticket_price * ticket_count - discount_applied;

    // Create booking
    const booking = await Booking.create(
      {
        user_id: req.user.id,
        event_id,
        ticket_count,
        total_amount,
        discount_applied,
        promo_code: promoUsed,
        status: "active",
      },
      { transaction: t },
    );

    // Decrement available tickets and save event
    event.tickets_left -= ticket_count;
    await event.save({ transaction: t });

    await t.commit();

    res.status(201).json({
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ error: error.message });
  }
});

export default router;
