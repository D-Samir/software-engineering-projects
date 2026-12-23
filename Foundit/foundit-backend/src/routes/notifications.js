import { Router } from "express";
import Notification from "../models/Notification.js";
import { requireAuth } from "../middleware/auth.js";
import { notificationJSON } from "../utils/serialize.js";

const router = Router();

// GET /api/notifications  → my notifications, newest first
router.get("/", requireAuth, async (req, res) => {
  const list = await Notification.find({ userId: req.user._id }).sort({ createdAt: -1, _id: -1 }).limit(50);
  res.json(list.map(notificationJSON));
});

// POST /api/notifications/read-all
router.post("/read-all", requireAuth, async (req, res) => {
  await Notification.updateMany({ userId: req.user._id, unread: true }, { unread: false });
  res.json({ ok: true });
});

export default router;
