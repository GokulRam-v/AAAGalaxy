import { Router } from "express";
import { createAdminClient, getRequestUser } from "../lib/supabase.js";
import { getOtpConfig } from "../otp/config.js";
import { verifyVerificationToken } from "../otp/store.js";
import { isValidEmail, normalizeEmail } from "../otp/validation.js";

const router = Router();

router.post("/verify-email", async (req, res) => {
  const { user, supabase } = await getRequestUser(req);
  if (!user) {
    return res
      .status(401)
      .json({ ok: false, error: "Please sign in first." });
  }

  const body = req.body ?? {};
  const rawEmail = typeof body.email === "string" ? body.email : "";
  const verificationToken =
    typeof body.verificationToken === "string"
      ? body.verificationToken.trim()
      : "";

  if (!isValidEmail(rawEmail)) {
    return res
      .status(400)
      .json({ ok: false, error: "Please enter a valid email address." });
  }

  const email = normalizeEmail(rawEmail);
  const otpConfig = getOtpConfig();
  if (
    !verificationToken ||
    !verifyVerificationToken(
      otpConfig.secret,
      verificationToken,
      email,
      "email-verify"
    )
  ) {
    return res
      .status(400)
      .json({ ok: false, error: "Invalid or expired OTP verification." });
  }

  const admin = createAdminClient();
  if (admin && user.email?.toLowerCase() !== email) {
    const { error: authUpdateErr } = await admin.auth.admin.updateUserById(
      user.id,
      { email, email_confirm: true }
    );
    if (authUpdateErr) {
      return res
        .status(400)
        .json({ ok: false, error: authUpdateErr.message });
    }
  }

  const { error: profileError } = await supabase
    .from("profiles")
    .update({
      email,
      email_verified: true,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (profileError) {
    return res
      .status(400)
      .json({ ok: false, error: profileError.message });
  }

  return res.json({
    ok: true,
    email,
    emailVerified: true,
  });
});

export default router;
