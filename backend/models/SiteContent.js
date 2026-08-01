import mongoose from "mongoose";

const giftSchema = new mongoose.Schema(
  {
    icon: { type: String, required: true },
    title: { type: String, required: true },
    text: { type: String, required: true },
  },
  { _id: true }
);

const siteContentSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: "main" },
    girlfriendName: { type: String, default: "My Love" },
    yourName: { type: String, default: "Your Favourite Person" },
    relationshipStart: { type: Date, default: new Date("2024-09-15T00:00:00") },
    heroMessage: {
      type: String,
      default: "You turned ordinary days into my favourite memories.",
    },
    pickupLines: [{ type: String }],
    gifts: [giftSchema],
    questions: [{ type: String }],
    songTitle: { type: String, default: "In Every Lifetime" },
    songLyrics: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("SiteContent", siteContentSchema);
