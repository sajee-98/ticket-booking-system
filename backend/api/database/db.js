import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const USE_SQLITE = process.env.USE_SQLITE === "true";

let sequelize;

if (USE_SQLITE) {
  sequelize = new Sequelize({
    dialect: "sqlite",
    storage: process.env.SQLITE_FILE || "./dev.sqlite", // Set SQLITE_FILE in .env
    logging: console.log, // or false
  });
} else {
  const DB_HOST = process.env.DB_HOST || "localhost";
  const DB_PORT = process.env.DB_PORT || 3306;
  const DB_USER = process.env.DB_USER || "root";
  const DB_PASSWORD = process.env.DB_PASSWORD || "password";
  const DB_NAME = process.env.DB_NAME || "ticket_booking_system";

  sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    port: DB_PORT,
    dialect: "mysql",
    logging: console.log,
  });
}

export default sequelize;
