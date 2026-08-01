import app from "../backend/app.js";
import connectDB from "../backend/database/db.js";

function rebuildApiUrl(req) {
  const rawPath = req.query?.path;
  const forwardedPath = Array.isArray(rawPath)
    ? rawPath.join("/")
    : String(rawPath || "");

  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(req.query || {})) {
    if (key === "path") continue;
    if (Array.isArray(value)) {
      value.forEach((item) => query.append(key, String(item)));
    } else if (value !== undefined) {
      query.append(key, String(value));
    }
  }

  const cleanPath = forwardedPath.replace(/^\/+/, "");
  const queryString = query.toString();
  req.url = `/api/v1${cleanPath ? `/${cleanPath}` : ""}${
    queryString ? `?${queryString}` : ""
  }`;
}

export default async function handler(req, res) {
  try {
    rebuildApiUrl(req);

    // Health route does not require MongoDB, which makes deployment checks easier.
    if (req.url !== "/api/v1/health") {
      await connectDB();
    }

    return app(req, res);
  } catch (error) {
    console.error("Vercel function error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Server failed to start",
    });
  }
}
