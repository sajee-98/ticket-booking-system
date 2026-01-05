import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "change_this_to_strong_secret";

// Generate JWT token for a user (payload: user id + user_role)
export function generateToken(user) {
  return jwt.sign(
    {
      id: user.id,
      user_role: user.user_role,
      username: user.username, // optional, if you want
      email: user.email, // optional, if you want
    },
    JWT_SECRET,
    { expiresIn: "1h" },
  );
}

// Middleware to protect routes and verify token
export function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ error: "No token provided" });

  const token = authHeader.split(" ")[1]; // Bearer <token>
  if (!token) return res.status(401).json({ error: "Malformed token" });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid or expired token" });
    req.user = user; // attach user info to request
    next();
  });
}
