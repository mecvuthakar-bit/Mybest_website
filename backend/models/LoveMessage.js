import mongoose from "mongoose";

const loveMessageSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, maxlength: 60, default: "My Love" },
    message: { type: String, trim: true, required: true, maxlength: 1200 },
  },
  { timestamps: true }
);

export default mongoose.model("LoveMessage", loveMessageSchema);
