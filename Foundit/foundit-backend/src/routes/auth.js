import { Router } from "express";
import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { signToken, requireAuth } from "../middleware/auth.js";
import { publicUser, notify } from "../utils/serialize.js";

const router = Router();
const UNI = "@university.edu"; // only university emails can sign up

// POST /api/auth/register  { name, email, password }
router.post("/register", async (req, res) => {
  const { name = "", email = "", password = "" } = req.body || {};
  if (!name.trim() || !email.trim() || !password) return res.status(400).json({ message: "Fill in all fields." });
  if (!email.toLowerCase().endsWith(UNI)) return res.status(400).json({ message: `Use your ${UNI} email.` });
  if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters." });
  if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ message: "An account with this email already exists." });

  const user = await User.create({ name: name.trim(), email, password: await bcrypt.hash(password, 10) });
  await notify(user._id, "welcome", "Welcome to FoundIt", "A little kindness goes a long way. Start by browsing items or posting a report.", "/browse");
  res.status(201).json({ token: signToken(user), user: await publicUser(user) });
});

// POST /api/auth/login  { email, password }
router.post("/login", async (req, res) => {
  const { email = "", password = "" } = req.body || {};
  if (!email || !password) return res.status(400).json({ message: "Enter your email and password." });
  const user = await User.findOne({ email: email.toLowerCase().trim() });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ message: "Wrong email or password." });
  }
  res.json({ token: signToken(user), user: await publicUser(user) });
});

// GET /api/auth/me  → the logged-in user
router.get("/me", requireAuth, async (req, res) => {
  res.json(await publicUser(req.user));
});

export default router;
