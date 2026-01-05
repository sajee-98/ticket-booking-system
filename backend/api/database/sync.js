import sequelize from "./db.js";
import "./models/index.js"; // Ensure all models are loaded
import User from "./models/User.js";
import bcrypt from "bcryptjs";

// Create a default super admin user
const createSuperAdmin = async () => {
  const existing = await User.findOne({ where: { user_role: "super_admin" } });

  if (existing) {
    console.log("✅ Super admin already exists.");
    return;
  }

  const hashedPassword = await bcrypt.hash("admin12", 10);

  await User.create({
    username: "admin",
    user_role: "super_admin",
    password: hashedPassword,
    email: "a@a.a",
    first_name: "Super",
    last_name: "Admin",
    phone_number: "1234567890",
    identity_number: "SA12345678",
  });

  console.log("✅ Super admin created.");
};

const init = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ DB connected!");

    await sequelize.sync({ alter: true }); // or force: true
    console.log("✅ Tables synced!");

    await createSuperAdmin();
  } catch (err) {
    console.error("❌ Error connecting or syncing:", err);
  } finally {
    await sequelize.close(); // Optional: only if this script is a one-time run
  }
};

init();
