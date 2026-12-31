import { getOtpConfig } from "./config.js";
import {
  sendOtpEmailViaGmail,
  verifyGmailSmtpConnection,
} from "./mailer.js";
import {
  checkSendLimits,
  generateSixDigitOtp,
  issueOtpRecord,
  rollbackIssuedOtp,
  verifyOtpAgainstStore,
} from "./store.js";
import {
  isValidEmail,
  isValidOtpPurpose,
  isValidSixDigitOtp,
  maskEmail,
  normalizeEmail,
  sanitizeOtpCode,
} from "./validation.js";

export async function sendEmailOtp(input) {
  const rawEmail = typeof input.email === "string" ? input.email : "";
  if (!isValidEmail(rawEmail)) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_EMAIL",
      message: "Please enter a valid email address.",
    };
  }

  if (!isValidOtpPurpose(input.purpose)) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_PURPOSE",
      message: "Invalid OTP purpose.",
    };
  }

  const email = normalizeEmail(rawEmail);
  const purpose = input.purpose;
  const config = getOtpConfig();

  if (!config.isConfigured) {
    return {
      ok: false,
      status: 503,
      code: "GMAIL_NOT_CONFIGURED",
      message:
        "Gmail App Password is not configured yet. Set GMAIL_USER and GMAIL_APP_PASSWORD and restart the backend server.",
    };
  }

  const rateCheck = checkSendLimits(email, purpose, config);
  if (!rateCheck.allowed) {
    return {
      ok: false,
      status: 429,
      code: "RATE_LIMITED",
      message: rateCheck.reason,
      resendAfterSeconds: rateCheck.retryAfterSeconds,
    };
  }

  const otp = generateSixDigitOtp();
  const { record, challengeToken, previousJti } = issueOtpRecord(
    email,
    purpose,
    otp,
    config
  );

  const mailResult = await sendOtpEmailViaGmail({
    recipientEmail: email,
    recipientName: input.recipientName,
    otp,
    purpose,
    config,
  });

  if (!mailResult.ok) {
    rollbackIssuedOtp(record, previousJti);
    const status = mailResult.code === "GMAIL_NOT_CONFIGURED" ? 503 : 502;
    return {
      ok: false,
      status,
      code: mailResult.code,
      message: mailResult.message,
    };
  }

  return {
    ok: true,
    status: 200,
    message: `6-digit verification code sent to ${maskEmail(email)}`,
    maskedEmail: maskEmail(email),
    expiresInSeconds: config.expiryMinutes * 60,
    resendAfterSeconds: config.resendCooldownSeconds,
    challengeToken,
  };
}

export async function verifyEmailOtp(input) {
  const rawEmail = typeof input.email === "string" ? input.email : "";
  if (!isValidEmail(rawEmail)) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_EMAIL",
      message: "Please enter a valid email address.",
    };
  }

  if (!isValidOtpPurpose(input.purpose)) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_PURPOSE",
      message: "Invalid OTP purpose.",
    };
  }

  const sanitizedOtp = sanitizeOtpCode(
    typeof input.otp === "string" ? input.otp : ""
  );
  if (!isValidSixDigitOtp(sanitizedOtp)) {
    return {
      ok: false,
      status: 400,
      code: "INVALID_OTP_FORMAT",
      message: "Please enter the complete 6-digit OTP code.",
    };
  }

  const email = normalizeEmail(rawEmail);
  const purpose = input.purpose;
  const config = getOtpConfig();

  const verification = verifyOtpAgainstStore({
    email,
    purpose,
    otp: sanitizedOtp,
    challengeToken:
      typeof input.challengeToken === "string"
        ? input.challengeToken
        : undefined,
    config,
  });

  if (!verification.ok) {
    const status =
      verification.code === "OTP_LOCKED"
        ? 429
        : verification.code === "OTP_EXPIRED" ||
            verification.code === "OTP_ALREADY_USED"
          ? 410
          : 400;
    return {
      ok: false,
      status,
      code: verification.code,
      message: verification.message,
      remainingAttempts: verification.remainingAttempts,
    };
  }

  return {
    ok: true,
    status: 200,
    message: "Email verification successful.",
    verifiedEmail: email,
    purpose,
    verificationToken: verification.verificationToken,
  };
}

export async function getOtpServiceStatus(checkSmtp = false) {
  const config = getOtpConfig();
  const base = {
    configured: config.isConfigured,
    provider: "gmail-app-password",
    senderEmailMasked: config.gmailUser ? maskEmail(config.gmailUser) : null,
    expiryMinutes: config.expiryMinutes,
    resendCooldownSeconds: config.resendCooldownSeconds,
    maxAttempts: config.maxAttempts,
    missingVars: config.missingVars,
  };

  if (checkSmtp) {
    const probe = await verifyGmailSmtpConnection();
    base.smtpReachable = probe.reachable;
    base.smtpMessage = probe.message;
  }

  return base;
}
