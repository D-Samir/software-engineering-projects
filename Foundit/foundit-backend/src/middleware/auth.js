import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const signToken = (user) =>
  jwt.sign({ id: String(user._id), role: user.role }, process.env.JWT_SECRET || "dev-secret", { expiresIn: "7d" });

// Reads "Authorization: Bearer <token>" and puts the user on req.user (or null)
async function readUser(req) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return null;
  try {
    const { id } = jwt.verify(token, process.env.JWT_SECRET || "dev-secret");
    return await User.findById(id);
  } catch {
    return null;
  }
}

// Route needs a logged-in user
export async function requireAuth(req, res, next) {
  req.user = await readUser(req);
  if (!req.user) return res.status(401).json({ message: "Please log in first." });
  next();
}

// Route works for guests too, but knows who you are if you're logged in
export async function optionalAuth(req, res, next) {
  req.user = await readUser(req);
  next();
}

// Route is for Student Affairs only
export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") return res.status(403).json({ message: "Admins only." });
  next();
}
