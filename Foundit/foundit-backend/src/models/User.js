import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true }, // stored hashed (bcrypt)
  major: { type: String, default: "" },
  year: { type: String, default: "" },
  role: { type: String, enum: ["student", "admin"], default: "student" },
  createdAt: { type: Date, default: Date.now },
});

// "Mariam Saleh" → "MS"
userSchema.virtual("initials").get(function () {
  return this.name.split(" ").filter(Boolean).map((p) => p[0]).join("").slice(0, 2).toUpperCase();
});
// "Mariam Saleh" → "Mariam S."
userSchema.virtual("short").get(function () {
  const [first, last] = this.name.split(" ");
  return last ? `${first} ${last[0]}.` : first;
});

userSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = String(ret._id);
    delete ret._id;
    delete ret.password; // never send the password
    return ret;
  },
});

export default mongoose.model("User", userSchema);
