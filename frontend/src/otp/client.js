import { apiFetch } from "@/lib/api-client";

export {
  isValidEmail,
  isValidSixDigitOtp,
  maskEmail,
  normalizeEmail,
  sanitizeOtpCode,
} from "./validation";

export async function requestEmailOtp(params) {
  try {
    const response = await apiFetch("/api/otp/send", {
      method: "POST",
      body: JSON.stringify(params),
    });

    const data = await response.json();
    return {
      ...data,
      status: data.status ?? response.status,
      ok: Boolean(data.ok && response.ok),
    };
  } catch {
    return {
      ok: false,
      status: 500,
      code: "SEND_FAILED",
      message: "Network error while sending OTP email. Please try again.",
    };
  }
}

export async function confirmEmailOtp(params) {
  try {
    const response = await apiFetch("/api/otp/verify", {
      method: "POST",
      body: JSON.stringify(params),
    });

    const data = await response.json();
    return {
      ...data,
      status: data.status ?? response.status,
      ok: Boolean(data.ok && response.ok),
    };
  } catch {
    return {
      ok: false,
      status: 500,
      message: "Network error while verifying OTP code. Please try again.",
    };
  }
}

export async function fetchOtpStatus(checkSmtp = false) {
  try {
    const url = checkSmtp ? "/api/otp/status?checkSmtp=true" : "/api/otp/status";
    const response = await apiFetch(url, { cache: "no-store" });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
