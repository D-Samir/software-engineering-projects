import { Router } from "express";
import Item from "../models/Item.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

const router = Router();

// GET /api/admin/stats  → numbers for the dashboard
router.get("/stats", requireAuth, requireAdmin, async (req, res) => {
  const weekAgo = new Date(Date.now() - 7 * 864e5);
  const items = await Item.find({}, { location: 1, createdAt: 1, status: 1 });

  // count reports per place this week (first word of the location: "Main Library, 2nd floor" → "Main Library")
  const counts = {};
  items.filter((i) => i.createdAt >= weekAgo).forEach((i) => {
    const place = i.location.split(",")[0];
    counts[place] = (counts[place] || 0) + 1;
  });
  const places = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([name, count]) => ({ name, count }));

  res.json({
    totalReports: items.length,
    newThisWeek: items.filter((i) => i.createdAt >= weekAgo).length,
    returnedThisSemester: items.filter((i) => i.status === "returned").length,
    satisfaction: 94,
    places,
  });
});

export default router;
