import { Router } from "express";
import fs from "fs";
import path from "path";
import Item from "../models/Item.js";
import User from "../models/User.js";
import Claim from "../models/Claim.js";
import { requireAuth, optionalAuth } from "../middleware/auth.js";
import { itemJSON, publicUser, notify } from "../utils/serialize.js";
import { CATEGORIES } from "../utils/categories.js";
import { words, newId } from "../utils/format.js";

const router = Router();
const UPLOADS = path.resolve("uploads");

// Saves a base64 photo sent by the frontend and returns its url
function savePhoto(dataUrl, id, req) {
  const m = /^data:image\/(png|jpe?g|webp);base64,(.+)$/.exec(dataUrl || "");
  if (!m) return "";
  const file = `${id}.${m[1] === "jpeg" ? "jpg" : m[1]}`;
  fs.mkdirSync(UPLOADS, { recursive: true });
  fs.writeFileSync(path.join(UPLOADS, file), Buffer.from(m[2], "base64"));
  return `${req.protocol}://${req.get("host")}/uploads/${file}`;
}

// Simple matching: opposite type, same category, and a shared word in the title or the same place
async function findMatches(item) {
  const candidates = await Item.find({
    _id: { $ne: item._id },
    type: item.type === "lost" ? "found" : "lost",
    category: item.category,
    status: { $ne: "returned" },
  });
  const mine = words(item.title);
  return candidates.filter((c) => c.location === item.location || words(c.title).some((w) => mine.includes(w)));
}

// GET /api/items  → all items, newest first
router.get("/", optionalAuth, async (req, res) => {
  const items = await Item.find().sort({ date: -1 });
  res.json(items.map((i) => itemJSON(i, req.user)));
});

// GET /api/items/:id  → one item + who reported it
router.get("/:id", optionalAuth, async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  const reporter = await User.findById(item.reporterId);
  res.json({ ...itemJSON(item, req.user), reporter: await publicUser(reporter) });
});

// POST /api/items  → report a lost or found item
router.post("/", requireAuth, async (req, res) => {
  const b = req.body || {};
  const look = CATEGORIES[b.category];
  if (!b.title || !look || !b.location || !["lost", "found"].includes(b.type)) {
    return res.status(400).json({ message: "Add the item name, category, location and type." });
  }
  if (b.type === "found" && (!b.question || !b.answer)) {
    return res.status(400).json({ message: "Found items need an ownership question and answer." });
  }

  const id = await newId("IT", Item);
  const item = await Item.create({
    _id: id,
    type: b.type,
    title: b.title.trim(),
    category: b.category,
    icon: look.icon, tint: look.tint, tone: look.tone,
    description: b.description || "",
    location: b.location,
    date: b.date ? new Date(b.date) : new Date(),
    photo: savePhoto(b.photo, id, req),
    private: b.category === "cards",
    question: b.type === "found" ? b.question : "",
    answer: b.type === "found" ? b.answer : "",
    reporterId: req.user._id,
  });

  await notify(req.user._id, "report", `Your ${item.type} report is live`, `${item.title} is now visible to all students.`, `/items/${item.id}`);

  // automatic matching
  const matches = await findMatches(item);
  if (item.type === "found") {
    for (const lost of matches) {
      lost.status = "matched";
      await lost.save();
      await notify(lost.reporterId, "match", `A possible match for your ${lost.title}`, `${item.title} was found at ${item.location}.`, `/items/${item.id}`);
    }
  } else if (matches.length) {
    item.status = "matched";
    await item.save();
    await notify(req.user._id, "match", `A possible match for your ${item.title}`, `${matches[0].title} was found at ${matches[0].location}.`, `/items/${matches[0].id}`);
  }

  res.status(201).json(itemJSON(item, req.user));
});

// POST /api/items/:id/claims  { answer, extra }  → "This is mine"
router.post("/:id/claims", requireAuth, async (req, res) => {
  const { answer = "", extra = "", proof = false } = req.body || {};
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  if (item.type !== "found") return res.status(400).json({ message: "Only found items can be claimed." });
  if (item.status === "returned") return res.status(400).json({ message: "This item was already returned." });
  if (String(item.reporterId) === String(req.user._id)) return res.status(400).json({ message: "You can’t claim an item you reported." });
  if (!answer.trim()) return res.status(400).json({ message: "Answer the finder’s question first." });
  if (await Claim.findOne({ itemId: item._id, userId: req.user._id, status: "pending" })) {
    return res.status(409).json({ message: "You already sent a claim for this item." });
  }

  const claim = await Claim.create({
    _id: await newId("CL", Claim),
    itemId: item._id, userId: req.user._id,
    answer: answer.trim(), extra: extra.trim(), proof: !!proof,
  });
  await notify(req.user._id, "claim", "Your claim is being reviewed", "Your answers have been sent to Student Affairs. We’ll be in touch soon.", "/account?tab=claims");
  res.status(201).json(claim.toJSON());
});

export default router;
