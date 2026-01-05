import express from "express";
import { Event, Booking } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";
import sequelize from "../../database/db.js";

const router = express.Router();

router.post("/", authenticateToken, async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { booking_id } = req.body;
    if (!booking_id)
      return res.status(400).json({ error: "Missing booking_id" });

    const booking = await Booking.findOne({
      where: { id: booking_id, user_id: req.user.id },
      transaction: t,
      lock: t.LOCK.UPDATE,
    });
    if (!booking) {
      await t.rollback();
      return res.status(404).json({ error: "Booking not found" });
    }

    if (booking.status !== "active") {
      await t.rollback();
      return res
        .status(400)
        .json({ error: "Only active bookings can be cancelled" });
    }

    // Fetch event and check time
    const event = await Event.findOne({
      where: { event_id: booking.event_id },
      transaction: t,
      lock: t.LOCK.UPDATE,
    });
    if (!event) {
      await t.rollback();
      return res.status(404).json({ error: "Event not found" });
    }

    const now = new Date();
    const eventDate = new Date(event.event_date);
    const diffMs = eventDate - now;
    const diffHours = diffMs / (1000 * 60 * 60);

    if (diffHours < 12) {
      await t.rollback();
      return res.status(400).json({
        error: "Cannot cancel booking within 12 hours of event start",
      });
    }

    // Update event's tickets_left
    event.tickets_left += booking.ticket_count;
    await event.save({ transaction: t });

    booking.status = "cancelled";
    await booking.save({ transaction: t });

    await t.commit();

    res.json({ message: "Booking cancelled", booking });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ error: error.message });
  }
});

export default router;
