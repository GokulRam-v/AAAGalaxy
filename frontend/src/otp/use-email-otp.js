import { useCallback, useEffect, useState } from "react";
import {
  confirmEmailOtp,
  normalizeEmail,
  requestEmailOtp,
} from "./client";

const EMPTY_DIGITS = ["", "", "", "", "", ""];

/**
 * React hook managing 6-digit email OTP send, countdown, and verification state.
 */
export function useEmailOtp(purpose) {
  const [digits, setDigits] = useState(EMPTY_DIGITS);
  const [otpSent, setOtpSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [maskedEmail, setMaskedEmail] = useState(null);
  const [expiresInSeconds, setExpiresInSeconds] = useState(600);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [challengeToken, setChallengeToken] = useState(null);
  const [targetEmail, setTargetEmail] = useState(null);
  const [verifiedEmail, setVerifiedEmail] = useState(null);
  const [verificationToken, setVerificationToken] = useState(null);
  const [focusTrigger, setFocusTrigger] = useState(0);

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = window.setTimeout(() => {
      setResendCooldown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [resendCooldown]);

  const resetOtpState = useCallback(() => {
    setDigits(EMPTY_DIGITS);
    setOtpSent(false);
    setMaskedEmail(null);
    setResendCooldown(0);
    setChallengeToken(null);
    setTargetEmail(null);
    setVerifiedEmail(null);
    setVerificationToken(null);
  }, []);

  const sendOtp = useCallback(
    async (email, recipientName) => {
      setSending(true);
      try {
        const res = await requestEmailOtp({
          email,
          purpose,
          recipientName,
        });

        if (res.resendAfterSeconds && res.resendAfterSeconds > 0) {
          setResendCooldown(res.resendAfterSeconds);
        }

        if (res.ok) {
          setOtpSent(true);
          setDigits(EMPTY_DIGITS);
          setMaskedEmail(res.maskedEmail ?? null);
          setExpiresInSeconds(res.expiresInSeconds ?? 600);
          setChallengeToken(res.challengeToken ?? null);
          setTargetEmail(normalizeEmail(email));
          setVerifiedEmail(null);
          setVerificationToken(null);
          setFocusTrigger((n) => n + 1);
        }

        return res;
      } finally {
        setSending(false);
      }
    },
    [purpose]
  );

  const verifyOtp = useCallback(
    async (email) => {
      const normalized = normalizeEmail(email);
      const otp = digits.join("");
      if (!/^\d{6}$/.test(otp)) {
        return {
          ok: false,
          status: 400,
          code: "INVALID_OTP_FORMAT",
          message: "Please enter all 6 OTP digits.",
        };
      }

      setVerifying(true);
      try {
        const tokenToUse =
          targetEmail === normalized ? (challengeToken ?? undefined) : undefined;
        const res = await confirmEmailOtp({
          email: normalized,
          purpose,
          otp,
          challengeToken: tokenToUse,
        });

        if (res.ok && res.verificationToken) {
          setVerifiedEmail(res.verifiedEmail ?? normalized);
          setVerificationToken(res.verificationToken);
        }

        return res;
      } finally {
        setVerifying(false);
      }
    },
    [challengeToken, digits, purpose, targetEmail]
  );

  const isVerifiedFor = useCallback(
    (email) =>
      Boolean(verificationToken && verifiedEmail === normalizeEmail(email)),
    [verificationToken, verifiedEmail]
  );

  return {
    digits,
    setDigits,
    otpSent,
    sending,
    verifying,
    maskedEmail,
    expiresInSeconds,
    resendCooldown,
    challengeToken,
    verifiedEmail,
    verificationToken,
    focusTrigger,
    sendOtp,
    verifyOtp,
    resetOtpState,
    isVerifiedFor,
  };
}
