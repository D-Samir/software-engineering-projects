import { Router } from "express";
import Claim from "../models/Claim.js";
import Item from "../models/Item.js";
import User from "../models/User.js";
import { requireAuth, requireAdmin } from "../middleware/auth.js";
import { claimJSON, notify } from "../utils/serialize.js";

const router = Router();

// adds the item and the student to each claim
async function withDetails(claims, viewer) {
  const items = await Item.find({ _id: { $in: claims.map((c) => c.itemId) } });
  const users = await User.find({ _id: { $in: claims.map((c) => c.userId) } });
  return claims.map((c) => claimJSON(
    c,
    items.find((i) => i._id === c.itemId),
    users.find((u) => String(u._id) === String(c.userId)),
    viewer,
  ));
}

// GET /api/claims  → admins see all claims, students see their own
router.get("/", requireAuth, async (req, res) => {
  const filter = req.user.role === "admin" ? {} : { userId: req.user._id };
  const claims = await Claim.find(filter).sort({ createdAt: -1 });
  res.json(await withDetails(claims, req.user));
});

// PATCH /api/claims/:id  { status, shelf? }  → approve, reject or mark as returned
router.patch("/:id", requireAuth, requireAdmin, async (req, res) => {
  const { status, shelf } = req.body || {};
  if (!["approved", "rejected", "returned"].includes(status)) return res.status(400).json({ message: "Status must be approved, rejected or returned." });
  const claim = await Claim.findById(req.params.id);
  if (!claim) return res.status(404).json({ message: "Claim not found" });
  const item = await Item.findById(claim.itemId);

  claim.status = status;
  if (status === "approved" || status === "rejected") claim.decidedAt = new Date();

  if (status === "approved") {
    claim.shelf = shelf || claim.shelf || "Shelf B-" + String(Math.floor(Math.random() * 20) + 1).padStart(2, "0");
    await notify(claim.userId, "approved", "Your claim was approved", `Pick up the ${item.title} from Student Affairs, Building A. Bring your student ID.`, "/account?tab=claims");
    // any other pending claims for the same item are rejected
    const others = await Claim.find({ itemId: item._id, status: "pending", _id: { $ne: claim._id } });
    for (const o of others) {
      o.status = "rejected"; o.decidedAt = new Date(); await o.save();
      await notify(o.userId, "rejected", "Your claim was not approved", `The ${item.title} was returned to its owner.`, "/account?tab=claims");
    }
  }
  if (status === "rejected") {
    await notify(claim.userId, "rejected", "Your claim was not approved", `Your answer for the ${item.title} didn’t match the finder’s description.`, "/account?tab=claims");
  }
  if (status === "returned") {
    item.status = "returned";
    await item.save();
    // close the owner's matching lost report too
    await Item.updateMany({ type: "lost", reporterId: claim.userId, category: item.category, status: { $ne: "returned" } }, { status: "returned" });
    await notify(item.reporterId, "returned", `Your ${item.title.toLowerCase()} is back with its owner`, "Thanks for helping another student. This report is now marked as returned.", `/items/${item.id}`);
  }

  await claim.save();
  const [full] = await withDetails([claim], req.user);
  res.json(full);
});

export default router;
