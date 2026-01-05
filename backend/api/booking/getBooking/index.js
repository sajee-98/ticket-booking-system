import express from "express";
import { Booking, Event } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";

const router = express.Router();

router.get("/", authenticateToken, async (req, res) => {
  try {
    // Optional pagination
    const limit = parseInt(req.query.limit) || 20;
    const offset = parseInt(req.query.offset) || 0;

    const bookings = await Booking.findAll({
      where: { user_id: req.user.id },
      include: [
        {
          model: Event,
          attributes: [
            "event_id",
            "event_name",
            "event_date",
            "location",
            "ticket_price",
          ],
        },
      ],
      order: [["created_at", "DESC"]],
      limit,
      offset,
    });

    res.json({ bookings });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
