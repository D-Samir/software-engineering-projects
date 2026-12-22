import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/foundit";
  try {
    await mongoose.connect(uri);
    console.log("✅ MongoDB connected");
  } catch (err) {
    console.error("❌ Could not connect to MongoDB:", err.message);
    console.error("   Check MONGO_URI in your .env file.");
    process.exit(1);
  }
}
