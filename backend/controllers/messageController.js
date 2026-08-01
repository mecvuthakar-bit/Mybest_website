import LoveMessage from "../models/LoveMessage.js";

export async function createLoveMessage(req, res, next) {
  try {
    const name = String(req.body.name || "My Love").trim();
    const message = String(req.body.message || "").trim();

    if (message.length < 2) {
      return res.status(400).json({
        success: false,
        message: "Please write a message before sending",
      });
    }

    const savedMessage = await LoveMessage.create({ name, message });

    return res.status(201).json({
      success: true,
      message: "Your secret reply is saved ❤️",
      data: { id: savedMessage._id, createdAt: savedMessage.createdAt },
    });
  } catch (error) {
    return next(error);
  }
}

export async function getLoveMessages(req, res, next) {
  try {
    const messages = await LoveMessage.find()
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    return res.status(200).json({ success: true, messages });
  } catch (error) {
    return next(error);
  }
}
