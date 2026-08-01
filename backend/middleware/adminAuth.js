export default function requireAdmin(req, res, next) {
  const expectedKey = process.env.ADMIN_KEY;
  const receivedKey = req.get("x-admin-key");

  if (!expectedKey) {
    return res.status(503).json({
      success: false,
      message: "ADMIN_KEY is not configured on the server",
    });
  }

  if (receivedKey !== expectedKey) {
    return res.status(401).json({ success: false, message: "Invalid admin key" });
  }

  return next();
}
