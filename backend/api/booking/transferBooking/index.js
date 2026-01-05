import express from "express";
import { Booking, User } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";
import sequelize from "../../database/db.js";

const router = express.Router();

router.post("/", authenticateToken, async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const { booking_id, username, email } = req.body;
    if (!booking_id || (!username && !email))
      return res.status(400).json({
        error: "Missing fields: booking_id and username or email required",
      });

    // Find the recipient user by username or email
    const toUser = await User.findOne({
      where: username ? { username } : { email },
      transaction: t,
    });

    if (!toUser) {
      await t.rollback();
      return res.status(404).json({ error: "Target user not found" });
    }

    if (toUser.id == req.user.id) {
      await t.rollback();
      return res
        .status(400)
        .json({ error: "Cannot transfer booking to yourself" });
    }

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
        .json({ error: "Only active bookings can be transferred" });
    }

    booking.user_id = toUser.id;
    booking.status = "transferred"; // Optional: mark as transferred
    await booking.save({ transaction: t });

    await t.commit();

    res.json({ message: "Booking transferred", booking });
  } catch (error) {
    await t.rollback();
    res.status(500).json({ error: error.message });
  }
});

export default router;
