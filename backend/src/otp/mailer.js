import nodemailer from "nodemailer";
import { getOtpConfig } from "./config.js";
import { buildOtpEmailContent } from "./templates.js";

function createGmailTransporter(config) {
  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: config.gmailUser,
      pass: config.gmailAppPassword,
    },
  });
}

export async function sendOtpEmailViaGmail({
  recipientEmail,
  recipientName,
  otp,
  purpose,
  config,
}) {
  if (!config.isConfigured) {
    return {
      ok: false,
      code: "GMAIL_NOT_CONFIGURED",
      message:
        "Gmail App Password is not configured yet. Set GMAIL_USER and GMAIL_APP_PASSWORD in backend/.env or frontend/.env.local and restart the backend server.",
    };
  }

  const transporter = createGmailTransporter(config);
  const content = buildOtpEmailContent({
    otp,
    purpose,
    recipientEmail,
    recipientName,
    expiresMinutes: config.expiryMinutes,
    brandName: config.fromName,
    supportEmail: config.gmailUser,
  });

  try {
    const info = await transporter.sendMail({
      from: `"${config.fromName}" <${config.gmailUser}>`,
      to: recipientEmail,
      subject: content.subject,
      text: content.text,
      html: content.html,
    });

    return { ok: true, messageId: info.messageId };
  } catch (err) {
    const isAuthError =
      err?.code === "EAUTH" ||
      err?.responseCode === 535 ||
      err?.responseCode === 534 ||
      /Invalid login|BadCredentials|Username and Password not accepted/i.test(
        err?.message ?? ""
      );

    if (isAuthError) {
      return {
        ok: false,
        code: "GMAIL_AUTH_FAILED",
        message:
          "Gmail authentication failed. Please check GMAIL_USER and your 16-character Google App Password (2-Step Verification must be enabled).",
      };
    }

    return {
      ok: false,
      code: "SEND_FAILED",
      message:
        "Unable to send verification email right now. Please verify your network connection and Gmail SMTP settings.",
    };
  }
}

export async function verifyGmailSmtpConnection() {
  const config = getOtpConfig();
  if (!config.isConfigured) {
    return {
      reachable: false,
      message: `Missing configuration: ${config.missingVars.join(", ")}`,
    };
  }

  try {
    const transporter = createGmailTransporter(config);
    await transporter.verify();
    return {
      reachable: true,
      message: "Gmail SMTP connection and App Password verified.",
    };
  } catch (err) {
    return {
      reachable: false,
      message: err instanceof Error ? err.message : "SMTP verify failed",
    };
  }
}
