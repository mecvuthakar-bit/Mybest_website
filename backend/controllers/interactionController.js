import Interaction from "../models/Interaction.js";

function userAgentFrom(req) {
  return String(req.get("user-agent") || "").slice(0, 500);
}

export async function recordVisit(req, res, next) {
  try {
    await Interaction.create({ type: "visit", userAgent: userAgentFrom(req) });
    return res.status(201).json({ success: true });
  } catch (error) {
    return next(error);
  }
}

export async function recordGiftOpen(req, res, next) {
  try {
    const giftTitle = String(req.body.giftTitle || "").trim();
    if (!giftTitle) {
      return res.status(400).json({ success: false, message: "giftTitle is required" });
    }

    await Interaction.create({
      type: "gift_open",
      giftTitle,
      userAgent: userAgentFrom(req),
    });

    return res.status(201).json({ success: true, message: "Gift open saved" });
  } catch (error) {
    return next(error);
  }
}

export async function recordQuizAnswer(req, res, next) {
  try {
    const question = String(req.body.question || "").trim();
    const answer = String(req.body.answer || "YES").trim().toUpperCase();

    if (!question) {
      return res.status(400).json({ success: false, message: "question is required" });
    }

    await Interaction.create({
      type: "quiz_answer",
      question,
      answer,
      userAgent: userAgentFrom(req),
    });

    return res.status(201).json({ success: true, message: "Answer saved" });
  } catch (error) {
    return next(error);
  }
}

export async function recordQuizComplete(req, res, next) {
  try {
    await Interaction.create({
      type: "quiz_complete",
      answer: String(req.body.yesCount ?? ""),
      userAgent: userAgentFrom(req),
    });

    return res.status(201).json({ success: true, message: "Quiz completion saved" });
  } catch (error) {
    return next(error);
  }
}

export async function getInteractionSummary(req, res, next) {
  try {
    const summary = await Interaction.aggregate([
      { $group: { _id: "$type", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
    ]);

    return res.status(200).json({ success: true, summary });
  } catch (error) {
    return next(error);
  }
}
