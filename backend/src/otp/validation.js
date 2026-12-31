export const OTP_PURPOSES = [
  "login",
  "forgot-password",
  "signup",
  "email-verify",
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export function isValidEmail(email) {
  const normalized = normalizeEmail(email);
  return normalized.length <= 254 && EMAIL_REGEX.test(normalized);
}

export function isValidOtpPurpose(value) {
  return typeof value === "string" && OTP_PURPOSES.includes(value);
}

export function sanitizeOtpCode(otp) {
  return String(otp || "").replace(/\D/g, "").slice(0, 6);
}

export function isValidSixDigitOtp(otp) {
  return /^\d{6}$/.test(String(otp || "").trim());
}

export function maskEmail(email) {
  const normalized = normalizeEmail(email);
  const atIndex = normalized.indexOf("@");
  if (atIndex <= 0) return normalized;

  const local = normalized.slice(0, atIndex);
  const domain = normalized.slice(atIndex + 1);
  if (local.length <= 2) {
    return `${local[0] ?? "*"}***@${domain}`;
  }
  return `${local.slice(0, 2)}${"*".repeat(Math.min(5, Math.max(2, local.length - 2)))}${local.slice(-1)}@${domain}`;
}
