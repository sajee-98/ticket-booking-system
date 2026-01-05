// models/User.js
import { DataTypes } from "sequelize";
import sequelize from "../db.js";

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    username: { type: DataTypes.STRING(50), allowNull: false, unique: true },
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
    password: { type: DataTypes.STRING(255), allowNull: false },
    email: { type: DataTypes.STRING(100), allowNull: false, unique: true },
    is_banned: { type: DataTypes.BOOLEAN, defaultValue: false },
    // Notification preferences
    is_opted_in_to_push_notifications: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    is_opted_in_to_email_notifications: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    is_opted_in_to_sms_notifications: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    // Promotional preferences
    is_opted_in_to_promotional_push_notifications: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    is_opted_in_to_promotional_emails: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    is_opted_in_to_promotional_sms: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    // Privacy settings
    is_profile_public: { type: DataTypes.BOOLEAN, defaultValue: true },
    is_email_public: { type: DataTypes.BOOLEAN, defaultValue: false },
    is_phone_public: { type: DataTypes.BOOLEAN, defaultValue: false },
    // Profile information
    first_name: { type: DataTypes.STRING(50) },
    last_name: { type: DataTypes.STRING(50) },
    date_of_birth: { type: DataTypes.DATE },
    identity_number: { type: DataTypes.STRING(50), unique: true },
    address: { type: DataTypes.STRING(255) },
    city: { type: DataTypes.STRING(100) },
    state: { type: DataTypes.STRING(100) },
    country: { type: DataTypes.STRING(100) },
    zip_code: { type: DataTypes.STRING(20) },
    phone_number: { type: DataTypes.STRING(15), unique: true },
  },
  {
    tableName: "users",
    underscored: true,
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

export default User;
