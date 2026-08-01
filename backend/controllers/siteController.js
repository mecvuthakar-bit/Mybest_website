import SiteContent from "../models/SiteContent.js";
import { defaultContent } from "../config/defaultContent.js";

export async function getSiteContent(req, res, next) {
  try {
    let content = await SiteContent.findOne({ key: "main" }).lean();

    if (!content) {
      content = (await SiteContent.create(defaultContent)).toObject();
    }

    return res.status(200).json({ success: true, content });
  } catch (error) {
    return next(error);
  }
}

export async function updateSiteContent(req, res, next) {
  try {
    const allowedFields = [
      "girlfriendName",
      "yourName",
      "relationshipStart",
      "heroMessage",
      "pickupLines",
      "gifts",
      "questions",
      "songTitle",
      "songLyrics",
    ];

    const updates = Object.fromEntries(
      Object.entries(req.body).filter(([key]) => allowedFields.includes(key))
    );

    const content = await SiteContent.findOneAndUpdate(
      { key: "main" },
      { $set: updates, $setOnInsert: { key: "main" } },
      { new: true, upsert: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: "Website content updated",
      content,
    });
  } catch (error) {
    return next(error);
  }
}
