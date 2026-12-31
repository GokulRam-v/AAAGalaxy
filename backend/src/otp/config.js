import crypto from "node:crypto";

const PLACEHOLDER_PASSWORDS = new Set([
  "",
  "your-app-password",
  "your-16-char-app-password",
  "paste-your-google-app-password",
  "paste-your-app-password-here",
  "abcdefghijklmnop",
]);

const globalForOtpSecret = globalThis;

function parsePositiveInt(raw, fallback, min, max) {
  if (!raw) return fallback;
  const parsed = Number.parseInt(raw, 10);
  if (!Number.isFinite(parsed) || parsed < min || parsed > max) {
    return fallback;
  }
  return parsed;
}

function getRuntimeSecret(appPassword) {
  const envSecret = process.env.OTP_SECRET?.trim();
  if (envSecret && envSecret.length >= 16) {
    return envSecret;
  }
  if (appPassword) {
    return crypto
      .createHash("sha256")
      .update(`aaa-galaxy-otp:${appPassword}`)
      .digest("hex");
  }
  if (!globalForOtpSecret.__aaaGalaxyOtpFallbackSecret) {
    globalForOtpSecret.__aaaGalaxyOtpFallbackSecret = crypto
      .randomBytes(32)
      .toString("hex");
  }
  return globalForOtpSecret.__aaaGalaxyOtpFallbackSecret;
}

export function getOtpConfig() {
  const gmailUser = (
    process.env.GMAIL_USER ||
    process.env.EMAIL_USER ||
    ""
  ).trim();

  const rawAppPassword =
    process.env.GMAIL_APP_PASSWORD || process.env.EMAIL_APP_PASSWORD || "";
  const gmailAppPassword = rawAppPassword.replace(/\s+/g, "").trim();

  const missingVars = [];
  if (!gmailUser || !gmailUser.includes("@")) {
    missingVars.push("GMAIL_USER");
  }
  if (
    !gmailAppPassword ||
    PLACEHOLDER_PASSWORDS.has(gmailAppPassword.toLowerCase())
  ) {
    missingVars.push("GMAIL_APP_PASSWORD");
  }

  return {
    gmailUser,
    gmailAppPassword,
    fromName: (process.env.OTP_FROM_NAME || "AAA Galaxy Atelier").trim(),
    expiryMinutes: parsePositiveInt(process.env.OTP_EXPIRY_MINUTES, 10, 1, 60),
    resendCooldownSeconds: parsePositiveInt(
      process.env.OTP_RESEND_COOLDOWN_SECONDS,
      30,
      5,
      300
    ),
    maxAttempts: parsePositiveInt(process.env.OTP_MAX_ATTEMPTS, 5, 1, 15),
    maxSendsPerWindow: parsePositiveInt(
      process.env.OTP_MAX_SENDS_PER_WINDOW,
      10,
      1,
      50
    ),
    rateWindowMinutes: parsePositiveInt(
      process.env.OTP_RATE_WINDOW_MINUTES,
      15,
      1,
      120
    ),
    secret: getRuntimeSecret(gmailAppPassword),
    isConfigured: missingVars.length === 0,
    missingVars,
  };
}
