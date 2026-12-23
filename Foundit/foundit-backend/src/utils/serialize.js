// Shapes database documents into exactly what the frontend expects.
import Item from "../models/Item.js";
import Notification from "../models/Notification.js";
import { dateLabel, timeAgo, isToday } from "./format.js";

// user + how many found items they returned
export async function publicUser(user) {
  if (!user) return null;
  const returned = await Item.countDocuments({ reporterId: user._id, type: "found", status: "returned" });
  return { ...user.toJSON(), returned };
}

// item for a viewer. The private answer is only sent to admins.
export function itemJSON(item, viewer) {
  const json = item.toJSON();
  json.dateLabel = dateLabel(item.date);
  if (!viewer || viewer.role !== "admin") delete json.answer;
  return json;
}

export function claimJSON(claim, item, user, viewer) {
  const json = claim.toJSON();
  json.item = item ? itemJSON(item, viewer) : null;
  json.user = user ? user.toJSON() : null;
  json.date = claim.createdAt;
  const when = claim.decidedAt ? dateLabel(claim.decidedAt).replace(/^(Today|Yesterday)/, (m) => m.toLowerCase()) : "";
  json.submitted = claim.status === "pending"
    ? `Submitted ${timeAgo(claim.createdAt).toLowerCase()}`
    : `${claim.status === "rejected" ? "Rejected" : "Approved"} ${when}`.trim();
  return json;
}

export function notificationJSON(n) {
  const json = n.toJSON();
  json.time = timeAgo(n.createdAt);
  json.group = isToday(n.createdAt) ? "Today" : "Earlier";
  return json;
}

export const notify = (userId, kind, title, text, link) =>
  Notification.create({ userId, kind, title, text, link });
