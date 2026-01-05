import express from "express";
import { Booking, Event } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";
import sequelize from "../../database/db.js";

const router = express.Router();

router.post("/", authenticateToken, async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { booking_id, ticket_count } = req.body;
    if (!booking_id || !ticket_count)
      return res.status(400).json({ error: "Missing fields" });

    if (ticket_count < 1)
      return res.status(400).json({ error: "Ticket count must be at least 1" });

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
        .json({ error: "Only active bookings can be updated" });
    }

    // Optional: Check if increasing ticket count is possible
    if (ticket_count > booking.ticket_count) {
      const event = await Event.findOne({
        where: { event_id: booking.event_id },
        transaction: t,
        lock: t.LOCK.UPDATE,
      });
      if (!event) {
        await t.rollback();
        return res.status(404).json({ error: "Event not found" });
      }
      const additionalTicketsNeeded = ticket_count - booking.ticket_count;
      if (event.tickets_left < additionalTicketsNeeded) {
        await t.rollback();
        return res.status(400).json({ error: "Not enough tickets available" });
      }
      event.tickets_left -= additionalTicketsNeeded;
      await event.save({ transaction: t });
    }

    // If reducing ticket count, increase event.tickets_left
    if (ticket_count < booking.ticket_count) {
      const event = await Event.findOne({
        where: { event_id: booking.event_id },
        transaction: t,
        lock: t.LOCK.UPDATE,
      });
      if (event) {
        event.tickets_left += booking.ticket_count - ticket_count;
        await event.save({ transaction: t });
      }
    }

    booking.ticket_count = ticket_count;
    await booking.save({ transaction: t });

    await t.commit();

    res.json({ message: "Booking updated", booking });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ error: error.message });
  }
});

export default router;
