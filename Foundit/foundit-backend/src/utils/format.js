// Turns dates into the labels the frontend shows ("Today, 10:40 AM", "25 minutes ago", ...)
const time = (d) => d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
const day = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

export function dateLabel(date) {
  const d = new Date(date);
  const now = new Date();
  const yesterday = new Date(now); yesterday.setDate(now.getDate() - 1);
  if (sameDay(d, now)) return `Today, ${time(d)}`;
  if (sameDay(d, yesterday)) return `Yesterday, ${time(d)}`;
  return `${day(d)}, ${time(d)}`;
}

export function timeAgo(date) {
  const d = new Date(date);
  const mins = Math.round((Date.now() - d) / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} minute${mins === 1 ? "" : "s"} ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24 && sameDay(d, new Date())) return `${hours} hour${hours === 1 ? "" : "s"} ago`;
  const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1);
  if (sameDay(d, yesterday)) return `Yesterday, ${time(d)}`;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export const isToday = (date) => sameDay(new Date(date), new Date());

// words used to compare answers and to match lost/found items
const STOP = ["a", "an", "the", "and", "my", "it", "is", "of", "on", "in", "with", "case"];
export const words = (s = "") => s.toLowerCase().replace(/[^a-z0-9 ]/g, " ").split(" ").filter((w) => w.length > 1 && !STOP.includes(w));

// readable unique ids like "IT-482913" / "CL-104577"
export async function newId(prefix, Model) {
  for (;;) {
    const id = `${prefix}-${Math.floor(100000 + Math.random() * 900000)}`;
    if (!(await Model.findById(id))) return id;
  }
}
