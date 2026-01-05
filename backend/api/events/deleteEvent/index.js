import express from "express";
import { Event } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";

const router = express.Router();

router.delete("/", authenticateToken, async (req, res) => {
  try {
    const { event_id } = req.body;
    if (!event_id) return res.status(400).json({ error: "Missing event_id" });

    const event = await Event.findOne({ where: { event_id } });
    if (!event) return res.status(404).json({ error: "Event not found" });

    if (event.status === "deleted") {
      return res.status(400).json({ error: "Event is already deleted" });
    }

    event.status = "deleted";
    await event.save();

    res.json({ message: "Event deleted (soft)", event });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
