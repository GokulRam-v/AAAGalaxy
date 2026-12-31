const PURPOSE_COPY = {
  login: {
    subject: "Your AAA Galaxy Sign-In Verification Code",
    eyebrow: "ROYAL MEMBER PORTAL",
    heading: "Sign In Verification",
    intro:
      "Use the 6-digit verification code below to securely sign in to your AAA Galaxy account.",
  },
  "forgot-password": {
    subject: "Reset Your AAA Galaxy Password",
    eyebrow: "ACCOUNT RECOVERY",
    heading: "Password Reset Code",
    intro:
      "Use the 6-digit verification code below to verify your email and set a new password for your AAA Galaxy account.",
  },
  signup: {
    subject: "Verify Your Email for AAA Galaxy Membership",
    eyebrow: "ATELIER MEMBERSHIP",
    heading: "Verify Your Email",
    intro:
      "Welcome to AAA Galaxy. Enter this 6-digit verification code to confirm your email and unlock your Royal Member benefits.",
  },
  "email-verify": {
    subject: "Confirm Your AAA Galaxy Email Address",
    eyebrow: "PROFILE SECURITY",
    heading: "Verify Email Address",
    intro:
      "Use the 6-digit verification code below to confirm this email address on your AAA Galaxy member profile.",
  },
};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildOtpEmailContent({
  otp,
  purpose,
  recipientEmail,
  recipientName,
  expiresMinutes,
  brandName,
  supportEmail,
}) {
  const copy = PURPOSE_COPY[purpose] || PURPOSE_COPY.login;
  const safeName = recipientName?.trim()
    ? escapeHtml(recipientName.trim())
    : "Valued Guest";
  const safeEmail = escapeHtml(recipientEmail);
  const safeBrand = escapeHtml(brandName);
  const safeSupport = escapeHtml(supportEmail);
  const spacedOtp = otp.split("").join(" ");

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(copy.subject)}</title>
  </head>
  <body style="margin:0;padding:0;background-color:#0e0e0e;font-family:'Segoe UI',Arial,sans-serif;color:#e5e2e1;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#0e0e0e;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:520px;background-color:#1c1b1b;border:1px solid #4d4635;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="padding:28px 28px 20px;text-align:center;border-bottom:1px solid rgba(212,175,55,0.2);background:linear-gradient(180deg,#242018 0%,#1c1b1b 100%);">
                <div style="display:inline-block;padding:6px 14px;border-radius:999px;border:1px solid rgba(212,175,55,0.45);background-color:rgba(212,175,55,0.12);color:#f2ca50;font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;">
                  ${safeBrand}
                </div>
                <p style="margin:14px 0 4px;color:#d4af37;font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;">
                  ${escapeHtml(copy.eyebrow)}
                </p>
                <h1 style="margin:0;color:#ffffff;font-size:24px;line-height:32px;font-weight:600;">
                  ${escapeHtml(copy.heading)}
                </h1>
              </td>
            </tr>
            <tr>
              <td style="padding:28px;">
                <p style="margin:0 0 12px;color:#e5e2e1;font-size:14px;line-height:22px;">
                  Hello ${safeName},
                </p>
                <p style="margin:0 0 22px;color:#d0c5af;font-size:14px;line-height:22px;">
                  ${escapeHtml(copy.intro)}
                </p>
                <div style="margin:0 0 22px;padding:20px 16px;border-radius:12px;background-color:#131313;border:1px solid rgba(212,175,55,0.45);text-align:center;">
                  <div style="color:#99907c;font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;margin-bottom:8px;">
                    6-Digit Verification Code
                  </div>
                  <div style="color:#f2ca50;font-size:34px;line-height:40px;font-weight:700;letter-spacing:8px;font-family:'Courier New',monospace;">
                    ${escapeHtml(otp)}
                  </div>
                  <div style="margin-top:10px;color:#d0c5af;font-size:12px;">
                    Valid for <strong style="color:#ffffff;">${expiresMinutes} minutes</strong>
                  </div>
                </div>
                <p style="margin:0 0 10px;color:#99907c;font-size:12px;line-height:19px;">
                  This code was requested for <span style="color:#d0c5af;">${safeEmail}</span>. For your security, never share this code with anyone — AAA Galaxy Atelier will never ask for your OTP over phone or message.
                </p>
                <p style="margin:0;color:#99907c;font-size:12px;line-height:19px;">
                  If you did not request this email, you can safely ignore it.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:18px 28px;background-color:#131313;border-top:1px solid rgba(77,70,53,0.45);text-align:center;">
                <p style="margin:0;color:#99907c;font-size:11px;line-height:18px;">
                  Handcrafted Resin Art &amp; Royal Kundan Jewelry &bull; ${safeBrand}<br />
                  Need help? Contact <a href="mailto:${safeSupport}" style="color:#f2ca50;text-decoration:none;">${safeSupport}</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  const text = [
    `${brandName} — ${copy.heading}`,
    "",
    `Hello ${recipientName?.trim() || "Valued Guest"},`,
    "",
    copy.intro,
    "",
    `Your 6-digit OTP code: ${spacedOtp} (${otp})`,
    `Expires in: ${expiresMinutes} minutes`,
    "",
    `Requested for: ${recipientEmail}`,
    "For your security, never share this verification code with anyone.",
    "If you did not request this code, please ignore this email.",
    "",
    `Need help? ${supportEmail}`,
  ].join("\n");

  return { subject: copy.subject, html, text };
}
