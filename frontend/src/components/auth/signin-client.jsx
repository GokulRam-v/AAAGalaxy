import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, EyeOff, KeyRound, Loader2, Sparkles } from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useStore } from "@/context/store-context";
import { cn } from "@/lib/utils";
import { isValidEmail } from "@/otp/client";
import { EmailOtpBox } from "@/otp/components/email-otp-box";
import { useEmailOtp } from "@/otp/use-email-otp";

export function SignInClient() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const rawNext = searchParams.get("next");
  const nextPath =
    rawNext && rawNext.startsWith("/") && !rawNext.startsWith("//")
      ? rawNext
      : "/profile";

  const {
    isAuthenticated,
    profile,
    signInWithPassword,
    signInWithOtp,
    signInDemoMember,
    showToast,
  } = useStore();

  const [mode, setMode] = useState("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [otpEmail, setOtpEmail] = useState("");
  const emailOtp = useEmailOtp("login");
  const [error, setError] = useState(null);

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await signInWithPassword(email, password);
      if (!res.ok) {
        setError(res.error ?? "Unable to sign in.");
        return;
      }
      navigate(nextPath);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSendOtp = async () => {
    setError(null);
    if (!isValidEmail(otpEmail)) {
      setError("Please enter a valid email address first.");
      return;
    }

    const res = await emailOtp.sendOtp(otpEmail);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    showToast(res.message);
  };

  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!emailOtp.otpSent) {
      await handleSendOtp();
      return;
    }

    setSubmitting(true);
    try {
      const verifyRes = await emailOtp.verifyOtp(otpEmail);
      if (!verifyRes.ok || !verifyRes.verificationToken) {
        setError(verifyRes.message);
        return;
      }

      const res = await signInWithOtp(
        verifyRes.verifiedEmail ?? otpEmail,
        emailOtp.digits.join(""),
        verifyRes.verificationToken
      );
      if (!res.ok) {
        setError(res.error ?? "Unable to sign in with OTP.");
        return;
      }
      navigate(nextPath);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoSignIn = async () => {
    setError(null);
    setSubmitting(true);
    try {
      const res = await signInDemoMember();
      if (!res.ok) {
        setError(res.error ?? "Demo account not created yet.");
        return;
      }
      navigate(nextPath);
    } finally {
      setSubmitting(false);
    }
  };

  const signupHref =
    nextPath && nextPath !== "/profile"
      ? `/signup?next=${encodeURIComponent(nextPath)}`
      : "/signup";

  return (
    <AuthShell
      eyebrow="ROYAL MEMBER PORTAL"
      title="Welcome Back"
      subtitle="Sign in to access your wishlist, orders & loyalty stamps"
    >
      {isAuthenticated && (
        <div className="mb-4 flex items-center justify-between gap-2 rounded-lg border border-[#d4af37]/35 bg-[#5d4200]/25 px-3.5 py-2.5 text-[12px]">
          <span className="text-[#d0c5af]">
            Signed in as{" "}
            <strong className="text-[#f2ca50]">{profile.displayName}</strong>
          </span>
          <Link
            to="/profile"
            className="font-semibold text-[#f2ca50] hover:underline shrink-0"
          >
            View Profile →
          </Link>
        </div>
      )}

      {/* Password / OTP Mode Tabs */}
      <div className="mb-5 grid grid-cols-2 gap-2 rounded-lg border border-[#4d4635]/50 bg-[#131313] p-1">
        <button
          type="button"
          onClick={() => {
            setMode("password");
            setError(null);
          }}
          className={cn(
            "rounded-md py-2 text-[12px] font-semibold tracking-[0.06em] uppercase transition-all cursor-pointer",
            mode === "password"
              ? "border border-[#d4af37]/40 bg-[#d4af37]/20 text-[#f2ca50]"
              : "text-[#d0c5af] hover:text-[#e5e2e1]"
          )}
        >
          Password
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("otp");
            setError(null);
          }}
          className={cn(
            "rounded-md py-2 text-[12px] font-semibold tracking-[0.06em] uppercase transition-all cursor-pointer",
            mode === "otp"
              ? "border border-[#d4af37]/40 bg-[#d4af37]/20 text-[#f2ca50]"
              : "text-[#d0c5af] hover:text-[#e5e2e1]"
          )}
        >
          6-Digit OTP
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-[#ffb4ab]/40 bg-[#93000a]/25 px-3.5 py-2.5 text-[12px] leading-[18px] text-[#ffb4ab]"
        >
          {error}
        </div>
      )}

      {mode === "password" ? (
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="signin-email"
              className="mb-1 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
            >
              EMAIL ADDRESS
            </label>
            <Input
              id="signin-email"
              type="email"
              autoComplete="email"
              placeholder="ananya.sharma@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="signin-password"
                className="block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
              >
                PASSWORD
              </label>
              <Link
                to="/forgot-password"
                className="text-[11px] font-medium text-[#d4af37] hover:text-[#f2ca50] hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Input
                id="signin-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f2ca50] via-[#d4af37] to-[#c9a45c] py-3.5 text-[13px] font-semibold tracking-[0.08em] uppercase text-[#241a00] shadow-[0_8px_28px_-6px_rgba(212,175,55,0.28)] hover:brightness-110 active:scale-[0.98] disabled:opacity-70 transition-all duration-200 cursor-pointer"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>{submitting ? "SIGNING IN..." : "SIGN IN"}</span>
          </button>
        </form>
      ) : (
        <form onSubmit={handleOtpSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="otp-email"
              className="mb-1 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
            >
              EMAIL ADDRESS
            </label>
            <div className="relative flex items-center">
              <Input
                id="otp-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={otpEmail}
                onChange={(e) => {
                  setOtpEmail(e.target.value);
                  setError(null);
                  if (emailOtp.otpSent) {
                    emailOtp.resetOtpState();
                  }
                }}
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

          <AnimatePresence>
            {emailOtp.otpSent && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <EmailOtpBox
                  digits={emailOtp.digits}
                  onDigitsChange={emailOtp.setDigits}
                  maskedEmail={emailOtp.maskedEmail}
                  expiresInSeconds={emailOtp.expiresInSeconds}
                  resendCooldown={emailOtp.resendCooldown}
                  sending={emailOtp.sending}
                  verifying={emailOtp.verifying}
                  focusTrigger={emailOtp.focusTrigger}
                  ariaPrefix="Sign in"
                  onResend={handleSendOtp}
                />
              </motion.div>
            )}
          </AnimatePresence>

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
                ? "SENDING VERIFICATION OTP..."
                : submitting || emailOtp.verifying
                  ? "VERIFYING OTP..."
                  : emailOtp.otpSent
                    ? "VERIFY & SIGN IN"
                    : "SEND VERIFICATION OTP"}
            </span>
          </button>
        </form>
      )}

      <div className="my-5 flex items-center gap-3">
        <Separator className="flex-1" />
        <span className="text-[11px] font-medium tracking-widest uppercase text-[#99907c]">
          OR
        </span>
        <Separator className="flex-1" />
      </div>

      <button
        type="button"
        onClick={handleDemoSignIn}
        className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#d4af37]/40 bg-[#131313]/60 px-4 py-3 text-[12px] font-semibold tracking-[0.06em] uppercase text-[#f2ca50] hover:border-[#f2ca50] hover:bg-[#d4af37]/10 active:scale-[0.98] transition-all duration-200 cursor-pointer"
      >
        <Sparkles className="h-4 w-4" />
        <span>Continue as Ananya (Royal Member)</span>
      </button>

      <p className="mt-6 text-center text-[13px] text-[#d0c5af]">
        New to AAA Galaxy?{" "}
        <Link
          to={signupHref}
          className="font-semibold text-[#f2ca50] hover:underline underline-offset-4"
        >
          Create an Account
        </Link>
      </p>
    </AuthShell>
  );
}
