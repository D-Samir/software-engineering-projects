import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "path";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import itemRoutes from "./routes/items.js";
import claimRoutes from "./routes/claims.js";
import notificationRoutes from "./routes/notifications.js";
import adminRoutes from "./routes/admin.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "8mb" }));                 // photos come as base64, so allow bigger bodies
app.use("/uploads", express.static(path.resolve("uploads")));

app.get("/api", (req, res) => res.json({ ok: true, name: "FoundIt API" }));
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/claims", claimRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/admin", adminRoutes);

// unknown route
app.use((req, res) => res.status(404).json({ message: `Not found: ${req.method} ${req.originalUrl}` }));

// any error inside a route ends up here
app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
  console.error(err);
  const status = err.type === "entity.too.large" ? 413 : err.status || 500;
  res.status(status).json({ message: status === 413 ? "The photo is too large." : err.message || "Something went wrong." });
});

const PORT = process.env.PORT || 5000;
await connectDB();
app.listen(PORT, () => console.log(`🚀 FoundIt API running on http://localhost:${PORT}/api`));
