import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Eye, EyeOff, KeyRound, Loader2 } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Input } from "@/components/ui/input";
import { useStore } from "@/context/store-context";
import { isValidEmail } from "@/otp/client";
import { EmailOtpBox } from "@/otp/components/email-otp-box";
import { useEmailOtp } from "@/otp/use-email-otp";

/**
 * Forgot / Reset Password page powered by 6-digit Gmail OTP verification.
 */
export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const { hasAccountForEmail, resetPassword, showToast } = useStore();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const emailOtp = useEmailOtp("forgot-password");

  const handleSendOtp = async () => {
    setError(null);
    if (!isValidEmail(email)) {
      setError("Please enter a valid registered email address.");
      return;
    }
    const check = await hasAccountForEmail(email);
    if (check.known && !check.exists) {
      setError(
        "No member account found for this email address. Please create an account first."
      );
      return;
    }

    const res = await emailOtp.sendOtp(email);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    showToast(res.message);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!emailOtp.otpSent) {
      await handleSendOtp();
      return;
    }

    if (!newPassword || newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }

    setSubmitting(true);
    try {
      const verifyRes = await emailOtp.verifyOtp(email);
      if (!verifyRes.ok || !verifyRes.verificationToken) {
        setError(verifyRes.message);
        return;
      }

      const res = await resetPassword(
        verifyRes.verifiedEmail ?? email,
        emailOtp.digits.join(""),
        newPassword,
        verifyRes.verificationToken
      );
      if (!res.ok) {
        setError(res.error ?? "Unable to reset password.");
        return;
      }
      navigate("/login");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthShell
      eyebrow="ACCOUNT RECOVERY"
      title="Reset Password"
      subtitle="Verify your email with a 6-digit code to set a new password"
    >
      {error && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-[#ffb4ab]/40 bg-[#93000a]/25 px-3.5 py-2.5 text-[12px] leading-[18px] text-[#ffb4ab]"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="reset-email"
            className="mb-1 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
          >
            REGISTERED EMAIL
          </label>
          <div className="relative flex items-center">
            <Input
              id="reset-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError(null);
                if (emailOtp.otpSent) {
                  emailOtp.resetOtpState();
                }
              }}
              placeholder="your.email@gmail.com"
              className="pr-24"
            />
            <button
              type="button"
              disabled={emailOtp.sending || emailOtp.resendCooldown > 0}
              onClick={handleSendOtp}
              className="absolute right-2 px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#f2ca50] hover:opacity-80 disabled:text-[#99907c] disabled:cursor-not-allowed cursor-pointer"
            >
              {emailOtp.sending
                ? "SENDING..."
                : emailOtp.resendCooldown > 0
                  ? `${emailOtp.resendCooldown}s`
                  : emailOtp.otpSent
                    ? "RESEND"
                    : "SEND OTP"}
            </button>
          </div>
        </div>

        {emailOtp.otpSent && (
          <>
            <EmailOtpBox
              digits={emailOtp.digits}
              onDigitsChange={emailOtp.setDigits}
              maskedEmail={emailOtp.maskedEmail}
              expiresInSeconds={emailOtp.expiresInSeconds}
              resendCooldown={emailOtp.resendCooldown}
              sending={emailOtp.sending}
              verifying={emailOtp.verifying}
              focusTrigger={emailOtp.focusTrigger}
              ariaPrefix="Reset"
              onResend={handleSendOtp}
            />

            <div>
              <label
                htmlFor="new-password"
                className="mb-1 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
              >
                NEW PASSWORD
              </label>
              <div className="relative">
                <Input
                  id="new-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Min 6 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="pr-11"
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#d0c5af] hover:text-[#f2ca50] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </>
        )}

        <button
          type={emailOtp.otpSent ? "submit" : "button"}
          disabled={submitting || emailOtp.sending || emailOtp.verifying}
          onClick={emailOtp.otpSent ? undefined : handleSendOtp}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f2ca50] via-[#d4af37] to-[#c9a45c] py-3.5 text-[13px] font-semibold tracking-[0.08em] uppercase text-[#241a00] shadow-[0_8px_28px_-6px_rgba(212,175,55,0.28)] hover:brightness-110 active:scale-[0.98] disabled:opacity-70 transition-all duration-200 cursor-pointer"
        >
          {submitting || emailOtp.sending || emailOtp.verifying ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <KeyRound className="h-4 w-4" />
          )}
          <span>
            {emailOtp.sending
              ? "SENDING RESET CODE..."
              : submitting || emailOtp.verifying
                ? "UPDATING PASSWORD..."
                : emailOtp.otpSent
                  ? "UPDATE PASSWORD"
                  : "SEND RESET CODE"}
          </span>
        </button>
      </form>

      <div className="mt-6 flex justify-center">
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 text-[13px] text-[#d0c5af] hover:text-[#f2ca50] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Sign In</span>
        </Link>
      </div>
    </AuthShell>
  );
}
