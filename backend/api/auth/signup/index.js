import express from "express";
import bcrypt from "bcryptjs";
import User from "../../database/models/User.js";

const router = express.Router();

const allowedRoles = ["student", "guest", "people", "other"]; // Only allow these for self-signup

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

router.post("/", async (req, res) => {
  try {
    let { username, password, email, user_role } = req.body;

    // Trim input
    username = username?.trim();
    email = email?.trim();

    if (!username || !password || !email || !user_role)
      return res.status(400).json({ error: "Missing fields" });

    if (!isValidEmail(email))
      return res.status(400).json({ error: "Invalid email format" });

    if (!allowedRoles.includes(user_role))
      return res.status(400).json({ error: "Invalid user role" });

    // Check for existing username/email
    const existingUser = await User.findOne({
      where: { [User.sequelize.Op.or]: [{ username }, { email }] },
    });
    if (existingUser)
      return res
        .status(409)
        .json({ error: "Username or email already exists" });

    // (Optional) Password strength check
    if (password.length < 6)
      return res
        .status(400)
        .json({ error: "Password must be at least 6 characters" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      username,
      password: hashedPassword,
      email,
      user_role,
    });

    res.status(201).json({ message: "User created", userId: newUser.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
