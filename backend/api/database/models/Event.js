import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const Event = sequelize.define(
  "Event",
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    event_id: { type: DataTypes.STRING(50), allowNull: false, unique: true },
    event_name: { type: DataTypes.STRING(100), allowNull: false },
    event_date: { type: DataTypes.DATE, allowNull: false },
    location: { type: DataTypes.STRING(255), allowNull: false },
    description: { type: DataTypes.TEXT },
    ticket_count: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1 },
    },
    tickets_left: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 0 },
    },
    ticket_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: { min: 0 },
    },
    including_taxes: { type: DataTypes.BOOLEAN, defaultValue: true },
    including_promos: { type: DataTypes.BOOLEAN, defaultValue: false },
    status: {
      type: DataTypes.ENUM("active", "cancelled", "deleted"),
      defaultValue: "active",
    },
    sold_tickets: {
      type: DataTypes.VIRTUAL,
      get() {
        return this.ticket_count - this.tickets_left;
      },
    },
  },
  {
    tableName: "events",
    underscored: true,
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

export default Event;
