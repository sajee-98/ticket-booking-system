import express from "express";
import { Event } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";

const router = express.Router();

router.put("/", authenticateToken, async (req, res) => {
  try {
    const { event_id, ...updateFields } = req.body;
    if (!event_id) return res.status(400).json({ error: "Missing event_id" });

    // Fetch event
    const event = await Event.findOne({ where: { event_id } });
    if (!event) return res.status(404).json({ error: "Event not found" });

    // Calculate tickets sold
    const ticketsSold = event.sold_tickets || 0;

    // Validation
    if (
      typeof updateFields.tickets_to_add !== "undefined" &&
      updateFields.tickets_to_add !== "" &&
      (isNaN(Number(updateFields.tickets_to_add)) ||
        Number(updateFields.tickets_to_add) < 0)
    ) {
      return res
        .status(400)
        .json({ error: "Tickets to Add must be a non-negative number" });
    }
    if (
      typeof updateFields.ticket_price !== "undefined" &&
      (isNaN(Number(updateFields.ticket_price)) ||
        Number(updateFields.ticket_price) < 0)
    ) {
      return res
        .status(400)
        .json({ error: "Ticket price must be a non-negative number" });
    }
    if (
      typeof updateFields.event_date !== "undefined" &&
      isNaN(Date.parse(updateFields.event_date))
    ) {
      return res.status(400).json({ error: "Invalid event date" });
    }
    if (
      typeof updateFields.event_name !== "undefined" &&
      updateFields.event_name.trim() === ""
    ) {
      return res.status(400).json({ error: "Event name cannot be empty" });
    }
    if (
      typeof updateFields.location !== "undefined" &&
      updateFields.location.trim() === ""
    ) {
      return res.status(400).json({ error: "Location cannot be empty" });
    }
    if (
      typeof updateFields.description !== "undefined" &&
      updateFields.description.trim() === ""
    ) {
      return res.status(400).json({ error: "Description cannot be empty" });
    }

    // Handle tickets_to_add
    if (
      typeof updateFields.tickets_to_add !== "undefined" &&
      updateFields.tickets_to_add !== ""
    ) {
      const add = Number(updateFields.tickets_to_add);
      if (add > 0) {
        event.ticket_count += add;
        event.tickets_left += add;
      }
    }

    // Only update allowed fields (NO tickets_left)
    const allowedFields = [
      "event_name",
      "event_date",
      "location",
      "description",
      "ticket_price",
    ];
    for (const key of allowedFields) {
      if (typeof updateFields[key] !== "undefined") {
        event[key] = updateFields[key];
      }
    }

    await event.save();

    res.json({ message: "Event updated", event });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
