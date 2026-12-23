import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  _id: { type: String }, // readable ids like "IT-2041"
  type: { type: String, enum: ["lost", "found"], required: true },
  title: { type: String, required: true, trim: true },
  category: { type: String, required: true },
  icon: String,
  tint: String,
  tone: String,
  description: { type: String, default: "" },
  location: { type: String, required: true },
  date: { type: Date, required: true },          // when it was lost / found
  photo: { type: String, default: "" },          // url of the uploaded photo
  private: { type: Boolean, default: false },    // ID cards etc. show a privacy chip
  question: { type: String, default: "" },       // ownership question (found items)
  answer: { type: String, default: "" },         // private answer, only admins see it
  status: { type: String, enum: ["open", "matched", "returned"], default: "open" },
  reporterId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now },
});

itemSchema.set("toJSON", {
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    ret.reporterId = String(ret.reporterId);
    return ret;
  },
});

export default mongoose.model("Item", itemSchema);
