import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  kind: { type: String, enum: ["claim", "match", "report", "approved", "rejected", "returned", "welcome"], required: true },
  title: { type: String, required: true },
  text: { type: String, default: "" },
  link: { type: String, default: "/" },
  unread: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

notificationSchema.set("toJSON", {
  versionKey: false,
  transform: (doc, ret) => {
    ret.id = String(ret._id);
    delete ret._id;
    ret.userId = String(ret.userId);
    return ret;
  },
});

export default mongoose.model("Notification", notificationSchema);
