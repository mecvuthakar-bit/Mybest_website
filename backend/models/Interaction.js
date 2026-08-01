import mongoose from "mongoose";

const interactionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["visit", "gift_open", "quiz_answer", "quiz_complete"],
      required: true,
    },
    giftTitle: { type: String, trim: true },
    question: { type: String, trim: true },
    answer: { type: String, trim: true },
    userAgent: { type: String, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Interaction", interactionSchema);
