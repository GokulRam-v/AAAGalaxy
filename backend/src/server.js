import "./config/env.js";
import cors from "cors";
import express from "express";
import { SERVER_PORT, getAllowedOrigins } from "./config/env.js";
import authRouter from "./routes/auth.js";
import loyaltyRouter from "./routes/loyalty.js";
import ordersRouter from "./routes/orders.js";
import otpRouter from "./routes/otp.js";
import profileRouter from "./routes/profile.js";
import supportRouter from "./routes/support.js";

const app = express();

function isAllowedOrigin(origin, req) {
  const normalized = origin.replace(/\/$/, "");
  if (getAllowedOrigins().has(normalized)) {
    return true;
  }

  const rawHost = req.headers["x-forwarded-host"] || req.headers.host || "";
  const requestHost = String(rawHost).split(",")[0].trim().toLowerCase();
  if (requestHost) {
    try {
      return new URL(normalized).host.toLowerCase() === requestHost;
    } catch {
      return false;
    }
  }

  return false;
}

app.use((req, res, next) => {
  cors({
    origin(origin, callback) {
      if (!origin) {
        return callback(null, false);
      }
      return callback(null, isAllowedOrigin(origin, req));
    },
    credentials: true,
  })(req, res, next);
});
app.use(express.json({ limit: "5mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "aaa-galaxy-backend" });
});

app.use("/api/otp", otpRouter);
app.use("/api/auth", authRouter);
app.use("/api/orders", ordersRouter);
app.use("/api/loyalty", loyaltyRouter);
app.use("/api/support", supportRouter);
app.use("/api/profile", profileRouter);

app.use((err, _req, res, next) => {
  if (res.headersSent) return next(err);
  console.error("Unhandled Express error:", err);
  return res.status(500).json({ ok: false, error: "Internal server error." });
});

if (!process.env.VERCEL) {
  app.listen(SERVER_PORT, () => {
    console.log(
      `AAA Galaxy Express backend listening on http://localhost:${SERVER_PORT}`
    );
  });
}

export default app;
