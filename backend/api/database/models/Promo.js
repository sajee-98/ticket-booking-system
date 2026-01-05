import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import Event from "./Event.js";

const Promo = sequelize.define(
  "Promo",
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    event_id: { type: DataTypes.STRING(50), allowNull: false },
    promo_code: { type: DataTypes.STRING(50), allowNull: false, unique: true },
    discount_percentage: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: false,
      validate: { min: 0, max: 100 },
    },
    start_date: { type: DataTypes.DATE, allowNull: false },
    end_date: { type: DataTypes.DATE, allowNull: false },
    max_users: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 0 },
    },
    max_uses_per_user: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: { min: 0 },
    },
  },
  {
    tableName: "promos",
    underscored: true,
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

export default Promo;
