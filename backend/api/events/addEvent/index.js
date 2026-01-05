import express from "express";
import { Event } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";
import { nanoid } from "nanoid";

const router = express.Router();

router.post("/", authenticateToken, async (req, res) => {
  try {
    const {
      event_name,
      event_date,
      location,
      description = "",
      ticket_count,
      ticket_price,
    } = req.body;

    // Basic validation
    if (
      !event_name ||
      !event_date ||
      !location ||
      ticket_count === undefined ||
      ticket_price === undefined
    ) {
      return res.status(400).json({ error: "Missing fields" });
    }

    if (isNaN(ticket_count) || ticket_count < 1) {
      return res
        .status(400)
        .json({ error: "Ticket count must be a positive number" });
    }

    if (isNaN(ticket_price) || ticket_price < 0) {
      return res
        .status(400)
        .json({ error: "Ticket price must be a non-negative number" });
    }

    const eventDateObj = new Date(event_date);
    if (isNaN(eventDateObj.getTime()) || eventDateObj < new Date()) {
      return res
        .status(400)
        .json({ error: "Event date must be a valid future date" });
    }

    const event_id = nanoid(12); // generate a unique event_id

    const event = await Event.create({
      event_id,
      event_name,
      event_date: eventDateObj,
      location,
      description,
      ticket_count,
      tickets_left: ticket_count, // Initialize tickets_left with total count
      ticket_price,
    });

    res.status(201).json({ message: "Event created", event });
  } catch (error) {
    // Handle unique constraint error for event_id
    if (error.name === "SequelizeUniqueConstraintError") {
      return res
        .status(409)
        .json({ error: "Event ID already exists, please try again." });
    }
    res.status(500).json({ error: error.message });
  }
});

export default router;
