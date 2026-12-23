// Fills the database with demo data for the presentation.
// Run:  npm run seed      (this deletes everything first!)
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import Item from "./models/Item.js";
import Claim from "./models/Claim.js";
import Notification from "./models/Notification.js";
import { CATEGORIES } from "./utils/categories.js";

const ago = (hours) => new Date(Date.now() - hours * 3600 * 1000);

await connectDB();
await Promise.all([User.deleteMany(), Item.deleteMany(), Claim.deleteMany(), Notification.deleteMany()]);

// ---------- users ----------
const pw = await bcrypt.hash("123456", 10);
const people = [
  ["mariam", "Mariam Saleh", "mariam.s@university.edu", "Computer Science", "2nd year"],
  ["nour", "Nour Ahmed", "nour.a@university.edu", "Pharmacy", "2nd year"],
  ["youssef", "Youssef Hany", "youssef.h@university.edu", "Engineering", "3rd year"],
  ["ali", "Ali Mahmoud", "ali.m@university.edu", "Business", "1st year"],
  ["hana", "Hana Mostafa", "hana.m@university.edu", "Medicine", "4th year"],
  ["salma", "Salma Rady", "salma.r@university.edu", "Law", "2nd year"],
  ["omar", "Omar Khaled", "omar.k@university.edu", "Engineering", "1st year"],
];
const U = {};
for (const [key, name, email, major, year] of people) {
  U[key] = await User.create({ name, email, major, year, password: pw });
}
U.admin = await User.create({
  name: "Amal Diab", email: "admin@university.edu", major: "Student Affairs", role: "admin",
  password: await bcrypt.hash("admin123", 10),
});

// ---------- items ----------
const item = (id, type, title, category, location, hoursAgo, reporter, extra = {}) => {
  const look = CATEGORIES[category];
  return Item.create({
    _id: id, type, title, category, location, date: ago(hoursAgo), createdAt: ago(hoursAgo),
    icon: extra.icon || look.icon, tint: extra.tint || look.tint, tone: extra.tone || look.tone,
    reporterId: U[reporter]._id, private: category === "cards", ...extra,
  });
};

await item("IT-2041", "found", "AirPods Pro case", "electronics", "Main Library, 2nd floor", 2, "nour", {
  description: "White charging case with a small scratch on the lid. Found on a desk near the window in the quiet study area. The earbuds are inside.",
  question: "What sticker is on the back of the case?", answer: "A small yellow star sticker",
});
await item("IT-2040", "lost", "Student ID card", "cards", "Central Cafeteria", 22, "hana", {
  description: "University ID card in a black holder. Lost around lunch time.",
});
await item("IT-2038", "lost", "AirPods Pro case", "electronics", "Main Library, 2nd floor", 26, "mariam", {
  description: "White charging case in a clear cover. I think I left it on a desk near the window in the quiet study area.", status: "matched",
});
await item("IT-2035", "found", "Blue water bottle", "bottles", "Sports Hall", 70, "ali", {
  description: "Metal water bottle, light blue with a white lid. Left on the benches after practice.",
  question: "What is written on the bottom of the bottle?", answer: "Initials Y.K.",
});
await item("IT-2033", "found", "Dell laptop charger", "electronics", "Building C, Lab 3", 95, "ali", {
  icon: "plug", tint: "#E8F5EE", tone: "#1F9461",
  description: "65W Dell charger with a round tip. Still plugged in under desk 12.",
  question: "What colour is the tape on the cable?", answer: "Red tape near the plug",
});
await item("IT-2031", "found", "Black backpack", "bags", "Lecture Hall 2", 125, "youssef", {
  description: "Black backpack with a laptop sleeve. Found under the back row of seats.",
  question: "What is in the front pocket?", answer: "A blue notebook and earphones",
});
await item("IT-2030", "lost", "Car keys, red keychain", "keys", "Parking, Gate 2", 118, "salma", {
  description: "Toyota key with a red leather keychain.",
});
await item("IT-2028", "found", "Navy umbrella", "other", "Main gate", 150, "ali", {
  description: "Folding navy umbrella with a wooden handle.",
  question: "What brand is printed on the strap?", answer: "Totes",
});
await item("IT-2026", "lost", "Casio fx-991ES calculator", "study", "Lecture Hall 5", 170, "youssef", {
  description: "Grey Casio calculator with my name scratched on the back cover.",
});
await item("IT-2022", "found", "Wireless mouse", "electronics", "Building B, Class 1", 250, "nour", {
  icon: "mouse", description: "Small grey Logitech mouse, no USB receiver.",
  question: "What is stuck under the mouse?", answer: "A small cat sticker",
});
await item("IT-2017", "lost", "Student ID card", "cards", "Lecture Hall 5", 120, "mariam", {
  description: "My student ID, lost between lectures.", status: "returned",
});
await item("IT-2012", "found", "Green water bottle", "bottles", "Sports Hall", 72, "mariam", {
  tint: "#E8F5EE", tone: "#1F9461", description: "Green plastic bottle with a gym sticker.",
  question: "What sticker is on it?", answer: "A gym logo", status: "returned",
});
await item("IT-2009", "found", "Black notebook", "study", "Main Library, 2nd floor", 290, "mariam", {
  icon: "notebook", description: "A5 black notebook with lecture notes.",
  question: "Whose name is on the first page?", answer: "Karim", status: "returned",
});

// ---------- claims ----------
await Claim.create([
  { _id: "CL-1082", itemId: "IT-2041", userId: U.mariam._id, status: "pending", proof: true, createdAt: ago(0.4),
    answer: "A small yellow star sticker",
    extra: "The right earbud has a slightly worn tip. My name is engraved inside the lid: “Mariam”." },
  { _id: "CL-1084", itemId: "IT-2031", userId: U.omar._id, status: "pending", createdAt: ago(1),
    answer: "A blue notebook and my earphones" },
  { _id: "CL-1079", itemId: "IT-2033", userId: U.youssef._id, status: "approved", proof: true, createdAt: ago(20),
    decidedAt: ago(3), shelf: "Shelf B-12", answer: "Red tape near the plug" },
  { _id: "CL-1076", itemId: "IT-2028", userId: U.salma._id, status: "approved", createdAt: ago(40),
    decidedAt: ago(26), shelf: "Shelf A-04", answer: "Totes" },
]);

// ---------- notifications (for Mariam) ----------
const n = (kind, title, text, link, hours, unread = true) =>
  ({ userId: U.mariam._id, kind, title, text, link, createdAt: ago(hours), unread });
await Notification.create([
  n("claim", "Your claim is being reviewed", "Your answers have been sent to Student Affairs. We’ll be in touch soon.", "/account?tab=claims", 0.17),
  n("match", "A possible match for your AirPods", "An AirPods Pro case was found at the Main Library, 2nd floor.", "/items/IT-2041", 0.42),
  n("report", "Your lost report is live", "AirPods Pro case is now visible to all students.", "/items/IT-2038", 1),
  n("returned", "Your water bottle is back with its owner", "Thanks for helping another student. This report is now marked as returned.", "/account", 30, false),
  n("welcome", "Welcome to FoundIt", "A little kindness goes a long way. Start by browsing items or posting a report.", "/browse", 300, false),
]);

console.log("🌱 Demo data added.");
console.log("   Student: mariam.s@university.edu / 123456");
console.log("   Admin:   admin@university.edu / admin123");
await mongoose.disconnect();
