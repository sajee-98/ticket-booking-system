import User from "./User.js";
import Event from "./Event.js";
import Booking from "./Booking.js";
import Promo from "./Promo.js";
import PromoUserRole from "./PromoUserRoles.js";

// Booking associations
Booking.belongsTo(User, { foreignKey: "user_id" });
Booking.belongsTo(Event, { foreignKey: "event_id", targetKey: "event_id" });
User.hasMany(Booking, { foreignKey: "user_id" });
Event.hasMany(Booking, { foreignKey: "event_id", sourceKey: "event_id" });

// Promo associations
Promo.belongsTo(Event, { foreignKey: "event_id", targetKey: "event_id" });
Event.hasMany(Promo, { foreignKey: "event_id", sourceKey: "event_id" });

// PromoUserRole associations
Promo.hasMany(PromoUserRole, { foreignKey: "promo_id" });
PromoUserRole.belongsTo(Promo, { foreignKey: "promo_id" });

export { User, Event, Booking, Promo, PromoUserRole };
