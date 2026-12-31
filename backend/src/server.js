import "./config/env.js";
import cors from "cors";
import express from "express";
import { CLIENT_ORIGIN, SERVER_PORT } from "./config/env.js";
import authRouter from "./routes/auth.js";
import loyaltyRouter from "./routes/loyalty.js";
import ordersRouter from "./routes/orders.js";
import otpRouter from "./routes/otp.js";
import profileRouter from "./routes/profile.js";
import supportRouter from "./routes/support.js";

const app = express();

app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true,
  })
);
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

app.listen(SERVER_PORT, () => {
  console.log(`AAA Galaxy Express backend listening on http://localhost:${SERVER_PORT}`);
});
