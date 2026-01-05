import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// === Middlewares ===
app.use(cors());
app.use(express.json());

// === Routes ===
// Auth
import signinRouter from "./auth/signin/index.js";
import signupRouter from "./auth/signup/index.js";

// Booking
import addBookingRouter from "./booking/addBooking/index.js";
import cancelBookingRouter from "./booking/cancelBooking/index.js";
import getBookingRouter from "./booking/getBooking/index.js";
import transferBookingRouter from "./booking/transferBooking/index.js";
import updateBookingRouter from "./booking/updateBooking/index.js";

// Events
import addEventRouter from "./events/addEvent/index.js";
import cancelEventRouter from "./events/cancelEvent/index.js";
import deleteEventRouter from "./events/deleteEvent/index.js";
import getEventRouter from "./events/getEvent/index.js";
import updateEventRouter from "./events/updateEvent/index.js";

// Profile
import addProfileRouter from "./profile/addProfile/index.js";
import banProfileRouter from "./profile/banProfile/index.js";
import deleteProfileRouter from "./profile/deleteProfile/index.js";
import getProfileRouter from "./profile/getProfile/index.js";
import unbanProfileRouter from "./profile/unbanProfile/index.js";
import updateProfileRouter from "./profile/updateProfile/index.js";

// Promos
import createPromoRouter from "./promos/createPromo/index.js";
import updatePromoRouter from "./promos/updatePromo/index.js";
import verifyPromoRouter from "./promos/verifyPromo/index.js";
import getPromoRouter from "./promos/getPromo/index.js";

// Docs
import docsRouter from "./docs/index.js";

// === Use routes ===
// Auth
app.use("/api/auth/signin", signinRouter);
app.use("/api/auth/signup", signupRouter);

// Booking
app.use("/api/booking/add", addBookingRouter);
app.use("/api/booking/cancel", cancelBookingRouter);
app.use("/api/booking/get", getBookingRouter);
app.use("/api/booking/transfer", transferBookingRouter);
app.use("/api/booking/update", updateBookingRouter);

// Events
app.use("/api/events/add", addEventRouter);
app.use("/api/events/cancel", cancelEventRouter);
app.use("/api/events/delete", deleteEventRouter);
app.use("/api/events/get", getEventRouter);
app.use("/api/events/update", updateEventRouter);

// Profile
app.use("/api/profile/add", addProfileRouter);
app.use("/api/profile/ban", banProfileRouter);
app.use("/api/profile/delete", deleteProfileRouter);
app.use("/api/profile/get", getProfileRouter);
app.use("/api/profile/unban", unbanProfileRouter);
app.use("/api/profile/update", updateProfileRouter);

// Promos
app.use("/api/promos/create", createPromoRouter);
app.use("/api/promos/update", updatePromoRouter);
app.use("/api/promos/verify", verifyPromoRouter);
app.use("/api/promos/get", getPromoRouter);
app.use("/api/promos/get/all", getPromoRouter);

// Docs
app.use("/api/docs", docsRouter);

// Root fallback
app.all("{*splate}", (req, res) => {
  res.json({
    message: "Welcome to the Ticket Booking System API",
    documentation: "/api/docs",
  });
});

// === Error handler (good practice) ===
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something broke! Check logs." });
});

// === Start server ===
const PORT = process.env.EXPRESS_API_PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Backend server running at http://localhost:${PORT}`);
});

export default app;
