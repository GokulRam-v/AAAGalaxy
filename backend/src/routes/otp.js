import { Router } from "express";
import {
  getOtpServiceStatus,
  sendEmailOtp,
  verifyEmailOtp,
} from "../otp/service.js";

const router = Router();

router.post("/send", async (req, res) => {
  const body = req.body ?? {};
  const result = await sendEmailOtp({
    email: typeof body.email === "string" ? body.email : undefined,
    purpose: body.purpose,
    recipientName:
      typeof body.recipientName === "string" ? body.recipientName : undefined,
  });
  return res.status(result.status).json(result);
});

router.post("/verify", async (req, res) => {
  const body = req.body ?? {};
  const result = await verifyEmailOtp({
    email: typeof body.email === "string" ? body.email : undefined,
    purpose: body.purpose,
    otp: typeof body.otp === "string" ? body.otp : undefined,
    challengeToken:
      typeof body.challengeToken === "string" ? body.challengeToken : undefined,
  });
  return res.status(result.status).json(result);
});

router.get("/status", async (req, res) => {
  const checkSmtp = req.query.checkSmtp === "true";
  const status = await getOtpServiceStatus(checkSmtp);
  return res.status(200).json(status);
});

export default router;
