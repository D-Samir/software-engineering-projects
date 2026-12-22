// ─────────────────────────────────────────────────────────────
//  API layer
//  Every page gets its data through the functions in this file.
//  Right now they read and write the demo data in memory.
//
//  USE_MOCK = false → talks to the real backend (foundit-backend) at API_URL
//  USE_MOCK = true  → uses the demo data in mockData.js (no backend needed)
// ─────────────────────────────────────────────────────────────
import { ITEMS, USERS, CLAIMS, NOTIFICATIONS, ADMIN_STATS } from "../data/mockData";

export const USE_MOCK = false;
const API_URL = "http://localhost:5000/api";

async function http(path, options = {}) {
  const token = localStorage.getItem("foundit_token");
  let res;
  try {
    res = await fetch(API_URL + path, {
      headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
      ...options,
    });
  } catch {
    throw new Error("Can’t reach the server. Make sure the backend is running (npm run dev in foundit-backend).");
  }
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && token) {
    // login expired → clear it and go to the login page
    localStorage.removeItem("foundit_token");
    localStorage.removeItem("foundit_user");
    window.location.href = "/login";
  }
  if (!res.ok) throw new Error(data.message || "Something went wrong. Is the backend running?");
  return data;
}

// ---- in-memory demo database ----
const db = {
  items: structuredClone(ITEMS),
  users: structuredClone(USERS),
  claims: structuredClone(CLAIMS),
  notifications: structuredClone(NOTIFICATIONS),
};
const wait = (data) => new Promise((r) => setTimeout(() => r(structuredClone(data)), 120));
let counter = 2050;

export const api = {
  // Auth ------------------------------------------------------------
  // POST /auth/login  { email, password } → { token, user }
  async login(email, password) {
    if (!USE_MOCK) return http("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    if (!email || !password) throw new Error("Enter your email and password.");
    if (!email.endsWith("@university.edu")) throw new Error("Use your @university.edu email.");
    const user = Object.values(db.users).find((u) => u.email === email.toLowerCase())
      || (email.startsWith("admin") ? db.users["u-admin"] : db.users["u-mariam"]);
    return wait({ token: "demo-token", user });
  },
  // POST /auth/register  { name, email, password } → { token, user }
  async register(name, email, password) {
    if (!USE_MOCK) return http("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) });
    if (!name || !email || !password) throw new Error("Fill in all fields.");
    if (!email.endsWith("@university.edu")) throw new Error("Use your @university.edu email.");
    if (password.length < 6) throw new Error("Password must be at least 6 characters.");
    const id = "u-" + Date.now();
    const initials = name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();
    db.users[id] = { id, name, short: name, initials, email, major: "", year: "", role: "student", returned: 0 };
    return wait({ token: "demo-token", user: db.users[id] });
  },

  // Items -----------------------------------------------------------
  // GET /items → Item[]
  async getItems() {
    if (!USE_MOCK) return http("/items");
    return wait(db.items);
  },
  // GET /items/:id → Item (+ reporter)
  async getItem(id) {
    if (!USE_MOCK) return http("/items/" + id);
    const item = db.items.find((i) => i.id === id);
    if (!item) throw new Error("Item not found");
    return wait({ ...item, reporter: db.users[item.reporterId] });
  },
  // POST /items  (FormData when there is a photo) → Item
  async createItem(data, userId) {
    if (!USE_MOCK) return http("/items", { method: "POST", body: JSON.stringify(data) });
    const item = { id: "IT-" + counter++, status: "open", reporterId: userId, dateLabel: "Just now", ...data };
    db.items.unshift(item);
    return wait(item);
  },

  // Claims ----------------------------------------------------------
  // GET /claims → Claim[] (admin: all, student: own)
  async getClaims() {
    if (!USE_MOCK) return http("/claims");
    return wait(db.claims.map((c) => ({ ...c, item: db.items.find((i) => i.id === c.itemId), user: db.users[c.userId] })));
  },
  // POST /items/:id/claims  { answer, extra } → Claim
  async createClaim(itemId, userId, answer, extra) {
    if (!USE_MOCK) return http(`/items/${itemId}/claims`, { method: "POST", body: JSON.stringify({ answer, extra }) });
    const claim = { id: "CL-" + counter++, itemId, userId, status: "pending", answer, extra, proof: false, submitted: "Submitted just now", date: "2026-11-24" };
    db.claims.unshift(claim);
    db.notifications.unshift({ id: "n" + counter++, userId, kind: "claim", title: "Your claim is being reviewed", text: "Your answers have been sent to Student Affairs. We’ll be in touch soon.", time: "Just now", group: "Today", unread: true, link: "/account?tab=claims" });
    return wait(claim);
  },
  // PATCH /claims/:id  { status } → Claim     status: approved | rejected | returned
  async updateClaim(id, status) {
    if (!USE_MOCK) return http("/claims/" + id, { method: "PATCH", body: JSON.stringify({ status }) });
    const claim = db.claims.find((c) => c.id === id);
    claim.status = status;
    const item = db.items.find((i) => i.id === claim.itemId);
    const notify = (kind, title, text) => db.notifications.unshift({ id: "n" + counter++, userId: claim.userId, kind, title, text, time: "Just now", group: "Today", unread: true, link: "/account?tab=claims" });
    if (status === "approved") {
      claim.submitted = "Approved just now"; claim.shelf = claim.shelf || "Shelf B-07";
      notify("approved", "Your claim was approved", `Pick up the ${item.title} from Student Affairs, Building A. Bring your student ID.`);
    }
    if (status === "rejected") notify("rejected", "Your claim was not approved", `Your answer for the ${item.title} didn’t match the finder’s description.`);
    if (status === "returned" && item) {
      item.status = "returned";
      // close the owner's matching lost report too
      db.items.filter((i) => i.type === "lost" && i.reporterId === claim.userId && i.status === "matched" && i.title === item.title)
        .forEach((i) => { i.status = "returned"; });
    }
    return wait(claim);
  },

  // Notifications ---------------------------------------------------
  // GET /notifications → Notification[]
  async getNotifications(userId) {
    if (!USE_MOCK) return http("/notifications");
    return wait(db.notifications.filter((n) => n.userId === userId));
  },
  // POST /notifications/read-all
  async markAllRead(userId) {
    if (!USE_MOCK) return http("/notifications/read-all", { method: "POST" });
    db.notifications.forEach((n) => { if (n.userId === userId) n.unread = false; });
    return wait(true);
  },

  // Admin -----------------------------------------------------------
  // GET /admin/stats
  async getStats() {
    if (!USE_MOCK) return http("/admin/stats");
    return wait(ADMIN_STATS);
  },
};
