import mongoose from "mongoose";

const claimSchema = new mongoose.Schema({
  _id: { type: String }, // "CL-1082"
  itemId: { type: String, ref: "Item", required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  answer: { type: String, required: true },
  extra: { type: String, default: "" },
  proof: { type: Boolean, default: false },
  status: { type: String, enum: ["pending", "approved", "rejected", "returned"], default: "pending" },
  shelf: { type: String, default: "" },   // where Student Affairs keeps the item
  decidedAt: Date,
  createdAt: { type: Date, default: Date.now },
});

claimSchema.set("toJSON", {
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = ret._id;
    delete ret._id;
    ret.userId = String(ret.userId);
    return ret;
  },
});

export default mongoose.model("Claim", claimSchema);
