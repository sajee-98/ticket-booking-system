import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Booking = sequelize.define(
  "Booking",
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false },
    event_id: { type: DataTypes.STRING(50), allowNull: false },
    ticket_count: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1 },
    },
    total_amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 },
    },
    discount_applied: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
    promo_code: { type: DataTypes.STRING(50), allowNull: true },
    status: {
      type: DataTypes.ENUM("active", "cancelled", "transferred"),
      defaultValue: "active",
    },
  },
  {
    tableName: "bookings",
    underscored: true,
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

export default Booking;
