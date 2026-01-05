import express from "express";
import { User } from "../../database/models/index.js";
import { authenticateToken } from "../../auth/utils/auth.js";
import bcrypt from "bcryptjs";

const router = express.Router();

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

router.post("/", authenticateToken, async (req, res) => {
  try {
    let { email, username, password } = req.body;
    const user = await User.findByPk(req.user.id);
    if (!user) return res.status(404).json({ error: "User not found" });

    // Trim input
    if (email) email = email.trim();
    if (username) username = username.trim();

    // Email validation and uniqueness
    if (email) {
      if (!isValidEmail(email)) {
        return res.status(400).json({ error: "Invalid email format" });
      }
      const existingEmail = await User.findOne({
        where: { email, id: { [User.sequelize.Op.ne]: user.id } },
      });
      if (existingEmail) {
        return res.status(409).json({ error: "Email already in use" });
      }
      user.email = email;
    }

    // Username uniqueness
    if (username) {
      const existingUsername = await User.findOne({
        where: { username, id: { [User.sequelize.Op.ne]: user.id } },
      });
      if (existingUsername) {
        return res.status(409).json({ error: "Username already in use" });
      }
      user.username = username;
    }

    // Password update (hash)
    if (password) {
      if (password.length < 6) {
        return res
          .status(400)
          .json({ error: "Password must be at least 6 characters" });
      }
      user.password = await bcrypt.hash(password, 10);
    }

    await user.save();

    // Exclude password from response
    const userObj = user.toJSON();
    delete userObj.password;

    res.json({ message: "Profile updated", user: userObj });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
