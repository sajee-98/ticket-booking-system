import { DataTypes } from "sequelize";
import sequelize from "../db.js";
import Promo from "./Promo.js";

const PromoUserRole = sequelize.define(
  "PromoUserRole",
  {
    promo_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      references: { model: Promo, key: "id" },
    },
    user_role: {
      type: DataTypes.ENUM(
        "super_admin",
        "admin",
        "event_manager",
        "student",
        "guest",
        "people",
        "other",
      ),
      allowNull: false,
    },
  },
  {
    tableName: "promo_user_roles",
    timestamps: false,
    underscored: true,
  },
);

export default PromoUserRole;
