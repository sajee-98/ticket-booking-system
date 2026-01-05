import express from "express";
import { Event } from "../../database/models/index.js";

const router = express.Router();

// Get all active events (with pagination)
router.get("/all", async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const offset = parseInt(req.query.offset) || 0;

    const events = await Event.findAll({
      where: { status: "active" }, // Only active events
      order: [["event_date", "ASC"]],
      limit,
      offset,
    });
    res.json({ events });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get specific event by event_id (only if active)
router.get("/:event_id", async (req, res) => {
  try {
    const { event_id } = req.params;
    const event = await Event.findOne({
      where: { event_id, status: "active" },
    });
    if (!event) return res.status(404).json({ error: "Event not found" });
    res.json({ event });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
