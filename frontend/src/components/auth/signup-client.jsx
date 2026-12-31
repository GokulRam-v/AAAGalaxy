import React, { useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Award,
  Camera,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Trash2,
  Upload,
} from "lucide-react";
import { AuthShell } from "@/components/auth/auth-shell";
import { Input } from "@/components/ui/input";
import { useStore } from "@/context/store-context";
import { readResizedAvatarFile } from "@/lib/image-upload";
import { cn } from "@/lib/utils";
import { isValidEmail } from "@/otp/client";
import { EmailOtpBox } from "@/otp/components/email-otp-box";
import { useEmailOtp } from "@/otp/use-email-otp";

export function SignUpClient() {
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
    hasAccountForEmail,
    signUp,
    showToast,
  } = useStore();

  const fileInputRef = useRef(null);
  const [avatar, setAvatar] = useState("");
  const [avatarName, setAvatarName] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("+91 ");
  const [shippingAddress, setShippingAddress] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);
  const emailOtp = useEmailOtp("signup");
  const isEmailVerified = emailOtp.isVerifiedFor(email);

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    const result = await readResizedAvatarFile(file);
    if (!result.ok || !result.dataUrl) {
      setError(result.error ?? "Unable to process profile image.");
      return;
    }
    setAvatar(result.dataUrl);
    setAvatarName(file.name);
    showToast("Profile photo added");
  };

  const handleRemoveAvatar = () => {
    setAvatar("");
    setAvatarName("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSendSignupOtp = async () => {
    setError(null);
    setNotice(null);
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address first.");
      return;
    }
    const check = await hasAccountForEmail(email);
    if (check.known && check.exists) {
      setError("An account with this email already exists. Please sign in.");
      return;
    }
    const res = await emailOtp.sendOtp(email, fullName.trim() || undefined);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    showToast(res.message);
  };

  const handleVerifySignupOtp = async () => {
    setError(null);
    const verifyRes = await emailOtp.verifyOtp(email);
    if (!verifyRes.ok) {
      setError(verifyRes.message);
      return;
    }
    showToast("Email verified! You can now create your Royal Account.");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (fullName.trim().length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!isValidEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    const check = await hasAccountForEmail(email);
    if (check.known && check.exists) {
      setError("An account with this email already exists. Please sign in.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    if (!password || password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (!acceptedTerms) {
      setError("Please accept the Royal Privileges & Privacy Policy to continue.");
      return;
    }

    let verificationToken = emailOtp.isVerifiedFor(email)
      ? emailOtp.verificationToken
      : null;

    if (!verificationToken) {
      if (!emailOtp.otpSent) {
        await handleSendSignupOtp();
        return;
      }

      const verifyRes = await emailOtp.verifyOtp(email);
      if (!verifyRes.ok || !verifyRes.verificationToken) {
        setError(verifyRes.message);
        return;
      }
      verificationToken = verifyRes.verificationToken;
    }

    setSubmitting(true);
    try {
      const res = await signUp({
        fullName,
        email,
        phone,
        password,
        shippingAddress,
        avatar: avatar || undefined,
        emailVerificationToken: verificationToken,
      });
      if (!res.ok) {
        setError(res.error ?? "Unable to create account.");
        return;
      }
      if (res.requiresEmailConfirmation) {
        setNotice(
          res.message ??
            "Account created! Confirm the verification email from Supabase before signing in."
        );
        return;
      }
      navigate(nextPath);
    } finally {
      setSubmitting(false);
    }
  };

  const loginHref =
    nextPath && nextPath !== "/profile"
      ? `/login?next=${encodeURIComponent(nextPath)}`
      : "/login";

  return (
    <AuthShell
      eyebrow="ATELIER MEMBERSHIP"
      title="Join AAA Galaxy"
      subtitle="Create your account for bespoke orders & loyalty stamps"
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

      <div className="mb-5 flex items-center justify-center gap-2 rounded-lg border border-[#d4af37]/30 bg-[#5d4200]/30 px-3 py-2 text-[12px] text-[#f2ca50]">
        <Award className="h-4 w-4 shrink-0" />
        <span>Welcome Gift: +250 Points &amp; 1st Loyalty Stamp</span>
      </div>

      {notice && (
        <div
          role="status"
          className="mb-4 rounded-lg border border-[#d4af37]/40 bg-[#5d4200]/30 px-3.5 py-2.5 text-[12px] leading-[18px] text-[#f2ca50]"
        >
          {notice}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-[#ffb4ab]/40 bg-[#93000a]/25 px-3.5 py-2.5 text-[12px] leading-[18px] text-[#ffb4ab]"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Profile Photo Upload */}
        <div className="rounded-xl border border-[#4d4635]/60 bg-[#131313]/75 p-3.5 sm:p-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
            <div className="relative mx-auto sm:mx-0 shrink-0">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-[#f2ca50] via-[#d4af37] to-[#5d4200] p-0.5 shadow-md">
                <img
                  src={avatar || "/images/logo-a.png"}
                  alt={fullName.trim() || "Profile photo preview"}
                  className="h-full w-full rounded-full bg-[#201f1f] object-cover"
                />
              </div>
              <button
                type="button"
                aria-label="Choose profile photo"
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#131313] bg-[#d4af37] text-[#131313] shadow hover:bg-[#f2ca50] transition-colors cursor-pointer"
              >
                <Camera className="h-3 w-3" strokeWidth={2.2} />
              </button>
              <input
                ref={fileInputRef}
                id="signup-avatar"
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
                aria-label="Upload profile photo"
              />
            </div>

            <div className="flex-1 text-center sm:text-left min-w-0">
              <label
                htmlFor="signup-avatar"
                className="block text-[11px] font-medium tracking-widest uppercase text-[#f2ca50]"
              >
                PROFILE IMAGE
              </label>
              <p className="mt-0.5 truncate text-[12px] text-[#d0c5af]">
                {avatarName
                  ? `Selected: ${avatarName}`
                  : "Upload a portrait for your Royal Member Pass"}
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#d4af37]/50 bg-[#d4af37]/10 px-3 py-1.5 text-[11px] font-semibold tracking-wider uppercase text-[#f2ca50] hover:bg-[#d4af37] hover:text-[#131313] transition-all cursor-pointer"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>{avatar ? "Change Image" : "Upload Image"}</span>
                </button>
                {avatar && (
                  <button
                    type="button"
                    onClick={handleRemoveAvatar}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#4d4635]/60 px-2.5 py-1.5 text-[11px] font-medium text-[#d0c5af] hover:border-[#ffb4ab]/60 hover:text-[#ffb4ab] transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3 w-3" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="signup-name"
              className="mb-1 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
            >
              FULL NAME
            </label>
            <Input
              id="signup-name"
              type="text"
              autoComplete="name"
              placeholder="Aarohi Mehta"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div>
            <label
              htmlFor="signup-email"
              className="mb-1 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
            >
              EMAIL ADDRESS
            </label>
            <div className="relative flex items-center">
              <Input
                id="signup-email"
                type="email"
                autoComplete="email"
                placeholder="aarohi@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                  if (emailOtp.otpSent || emailOtp.verificationToken) {
                    emailOtp.resetOtpState();
                  }
                }}
                className="pr-24"
                required
              />
              <button
                type="button"
                disabled={
                  isEmailVerified ||
                  emailOtp.sending ||
                  emailOtp.resendCooldown > 0
                }
                onClick={handleSendSignupOtp}
                className={cn(
                  "absolute right-2 inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-opacity",
                  isEmailVerified
                    ? "text-emerald-400 cursor-default"
                    : "text-[#f2ca50] hover:opacity-80 disabled:text-[#99907c] disabled:cursor-not-allowed cursor-pointer"
                )}
              >
                {isEmailVerified ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>VERIFIED</span>
                  </>
                ) : emailOtp.sending ? (
                  "SENDING..."
                ) : emailOtp.resendCooldown > 0 ? (
                  `${emailOtp.resendCooldown}s`
                ) : emailOtp.otpSent ? (
                  "RESEND"
                ) : (
                  "SEND OTP"
                )}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {emailOtp.otpSent && !isEmailVerified && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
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
                ariaPrefix="Sign up"
                onResend={handleSendSignupOtp}
                onVerifyClick={handleVerifySignupOtp}
                verifyButtonLabel="VERIFY EMAIL CODE"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label
              htmlFor="signup-phone"
              className="mb-1 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
            >
              PHONE NUMBER
            </label>
            <Input
              id="signup-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div>
            <label
              htmlFor="signup-address"
              className="mb-1 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
            >
              SHIPPING ADDRESS <span className="text-[#99907c]">(OPTIONAL)</span>
            </label>
            <Input
              id="signup-address"
              type="text"
              autoComplete="street-address"
              placeholder="42 Royal Heritage Enclave, Hyderabad"
              value={shippingAddress}
              onChange={(e) => setShippingAddress(e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="signup-password"
              className="mb-1 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
            >
              PASSWORD
            </label>
            <div className="relative">
              <Input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Min 6 chars"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-10"
                required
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

          <div>
            <label
              htmlFor="signup-confirm-password"
              className="mb-1 block text-[11px] font-medium tracking-widest uppercase text-[#d0c5af]"
            >
              CONFIRM PASSWORD
            </label>
            <Input
              id="signup-confirm-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
        </div>

        <label className="flex items-start gap-2.5 pt-1 text-[12px] leading-[18px] text-[#d0c5af] cursor-pointer">
          <input
            type="checkbox"
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-[#4d4635] bg-[#131313] text-[#d4af37] focus:ring-[#d4af37]"
          />
          <span>
            I agree to AAA Galaxy{" "}
            <span className="text-[#f2ca50]">Royal Privileges</span> &amp;
            Privacy Terms.
          </span>
        </label>

        <button
          type="submit"
          disabled={submitting || emailOtp.sending || emailOtp.verifying}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f2ca50] via-[#d4af37] to-[#c9a45c] py-3.5 text-[13px] font-semibold tracking-[0.08em] uppercase text-[#241a00] shadow-[0_8px_28px_-6px_rgba(212,175,55,0.28)] hover:brightness-110 active:scale-[0.98] disabled:opacity-70 transition-all duration-200 cursor-pointer"
        >
          {(submitting || emailOtp.sending || emailOtp.verifying) && (
            <Loader2 className="h-4 w-4 animate-spin" />
          )}
          <span>
            {emailOtp.sending
              ? "SENDING VERIFICATION OTP..."
              : emailOtp.verifying
                ? "VERIFYING EMAIL..."
                : submitting
                  ? "CREATING ROYAL ACCOUNT..."
                  : isEmailVerified || emailOtp.otpSent
                    ? "CREATE ROYAL ACCOUNT"
                    : "VERIFY EMAIL & CREATE ACCOUNT"}
          </span>
        </button>
      </form>

      <p className="mt-6 text-center text-[13px] text-[#d0c5af]">
        Already a Royal Member?{" "}
        <Link
          to={loginHref}
          className="font-semibold text-[#f2ca50] hover:underline underline-offset-4"
        >
          Sign In
        </Link>
      </p>
    </AuthShell>
  );
}
