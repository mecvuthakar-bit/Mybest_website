import cors from "cors";
import express from "express";
import interactionRoutes from "./routes/interactionRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";
import siteRoutes from "./routes/siteRoutes.js";
import errorMiddleware from "./middleware/errorMiddleware.js";

const app = express();

const configuredOrigins = String(process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors((req, callback) => {
    const origin = req.get("Origin");
    const host = req.get("X-Forwarded-Host") || req.get("Host");

    let sameOrigin = false;
    try {
      sameOrigin = Boolean(origin && host && new URL(origin).host === host);
    } catch {
      sameOrigin = false;
    }

    const allowed =
      !origin ||
      sameOrigin ||
      configuredOrigins.includes(origin) ||
      /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin);

    callback(null, {
      origin: allowed,
      methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      credentials: true,
    });
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Girlfriend Day API is running ❤️",
    endpoints: ["/api/v1/site", "/api/v1/interactions", "/api/v1/messages"],
  });
});

app.get("/api/v1/health", (req, res) => {
  res.json({ success: true, status: "healthy", time: new Date().toISOString() });
});

app.use("/api/v1/site", siteRoutes);
app.use("/api/v1/interactions", interactionRoutes);
app.use("/api/v1/messages", messageRoutes);
app.use(errorMiddleware);

export default app;
