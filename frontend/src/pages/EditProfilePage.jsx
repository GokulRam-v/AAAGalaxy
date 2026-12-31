import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Camera } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useStore } from "@/context/store-context";
import { apiFetch } from "@/lib/api-client";
import { readResizedAvatarFile } from "@/lib/image-upload";
import { parseShippingAddress } from "@/lib/supabase/auth-helpers";
import { cn } from "@/lib/utils";
import { isValidEmail } from "@/otp/client";
import { EmailOtpBox } from "@/otp/components/email-otp-box";
import { useEmailOtp } from "@/otp/use-email-otp";

/**
 * Edit Profile page with avatar upload, shipping address, and 6-digit email verification.
 */
export default function EditProfilePage() {
  const navigate = useNavigate();
  const {
    hydrated,
    isAuthenticated,
    profile,
    updateProfile,
    refreshUserData,
    showToast,
  } = useStore();

  const [fullName, setFullName] = useState(profile.fullName);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [address, setAddress] = useState(
    [profile.shippingAddressLine, profile.shippingCityPin]
      .filter(Boolean)
      .join(", ")
  );
  const [avatar, setAvatar] = useState(profile.avatar);
  const [emailVerified, setEmailVerified] = useState(profile.emailVerified);
  const [saving, setSaving] = useState(false);

  const [otpOpen, setOtpOpen] = useState(false);
  const emailOtp = useEmailOtp("email-verify");
  const fileInputRef = useRef(null);

  useEffect(() => {
    setFullName(profile.fullName);
    setEmail(profile.email);
    setPhone(profile.phone);
    setAddress(
      [profile.shippingAddressLine, profile.shippingCityPin]
        .filter(Boolean)
        .join(", ")
    );
    setAvatar(profile.avatar);
    setEmailVerified(profile.emailVerified);
  }, [profile]);

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const result = await readResizedAvatarFile(file);
    if (!result.ok || !result.dataUrl) {
      showToast(result.error ?? "Unable to process profile image");
      return;
    }
    setAvatar(result.dataUrl);
    showToast("Profile photo updated");
  };

  const handleSendVerifyOtp = async () => {
    if (!isValidEmail(email)) {
      showToast("Please enter a valid email address first");
      return;
    }
    setOtpOpen(true);
    const res = await emailOtp.sendOtp(email, fullName.trim() || undefined);
    if (!res.ok) {
      showToast(res.message);
      return;
    }
    showToast(res.message);
  };

  const handleConfirmOtp = async () => {
    const verifyRes = await emailOtp.verifyOtp(email);
    if (!verifyRes.ok || !verifyRes.verificationToken) {
      showToast(verifyRes.message);
      return;
    }

    const res = await apiFetch("/api/profile/verify-email", {
      method: "POST",
      body: JSON.stringify({
        email: verifyRes.verifiedEmail ?? email,
        verificationToken: verifyRes.verificationToken,
      }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      showToast(data.error ?? "Unable to verify email on profile");
      return;
    }

    setEmailVerified(true);
    setOtpOpen(false);
    await refreshUserData();
    showToast("Email address verified");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const parsed = parseShippingAddress(address);
      await updateProfile({
        fullName: fullName.trim() || profile.fullName,
        email: email.trim() || profile.email,
        phone: phone.trim() || profile.phone,
        shippingAddressLine:
          parsed.shippingAddressLine || profile.shippingAddressLine,
        shippingCityPin: parsed.shippingCityPin,
        avatar,
        emailVerified,
      });
      showToast("Profile changes saved");
      navigate("/profile");
    } finally {
      setSaving(false);
    }
  };

  if (hydrated && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
        <AppHeader variant="storefront" showSearch={true} />
        <main className="mx-auto flex-1 w-full max-w-md px-5 py-16 flex items-center justify-center">
          <div className="w-full rounded-2xl border border-[#4d4635]/60 bg-[#1c1b1b] p-8 text-center space-y-4">
            <h1 className="font-serif text-[26px] text-[#e5e2e1]">
              Sign In to Edit Profile
            </h1>
            <p className="text-[13px] text-[#d0c5af]">
              Please sign in to manage your saved address, phone, and email
              verification.
            </p>
            <div className="flex flex-col gap-2.5 pt-1">
              <Link
                to="/login?next=/profile/edit"
                className="w-full rounded-lg bg-gradient-to-r from-[#f2ca50] to-[#d4af37] py-3 text-[13px] font-semibold tracking-wider uppercase text-[#241a00]"
              >
                SIGN IN
              </Link>
              <Link
                to="/signup?next=/profile/edit"
                className="w-full rounded-lg border border-[#d4af37]/40 py-3 text-[13px] font-semibold tracking-wider uppercase text-[#f2ca50]"
              >
                CREATE ACCOUNT
              </Link>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
      <AppHeader variant="storefront" showSearch={true} />

      <main className="mx-auto flex-1 w-full max-w-md sm:max-w-lg md:max-w-3xl px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        <div className="mb-8 flex items-center gap-3">
          <Link
            to="/profile"
            aria-label="Back to Profile"
            className="-ml-1.5 rounded-full p-1.5 text-[#d0c5af] hover:bg-white/5 hover:text-[#d4af37] active:scale-95 transition-all duration-200"
          >
            <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
          </Link>
          <h1 className="font-serif text-[28px] leading-[36px] font-medium tracking-wide text-[#e5e2e1]">
            Edit Profile
          </h1>
        </div>

        <form
          onSubmit={handleSave}
          className="rounded-2xl border border-[#4d4635]/50 bg-[#1c1b1b]/90 p-5 sm:p-8 flex flex-col gap-6"
        >
          {/* Avatar Upload */}
          <div className="mb-2 flex flex-col items-center">
            <div className="relative">
              <div className="h-24 w-24 rounded-full bg-gradient-to-br from-[#f2ca50] via-[#d4af37] to-[#5d4200] p-0.5 shadow-lg">
                <img
                  src={avatar}
                  alt={fullName}
                  className="h-full w-full rounded-full bg-[#201f1f] object-cover"
                />
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
                aria-label="Upload avatar"
              />
              <button
                type="button"
                aria-label="Change Photo"
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#131313] bg-[#d4af37] text-[#131313] shadow-lg hover:bg-[#f2ca50] active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <Camera className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
            <p className="mt-2 text-[12px] text-[#d0c5af]">
              Tap the camera icon to update your member portrait
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="full-name"
                className="mb-1 block text-[11px] leading-[14px] font-medium tracking-widest uppercase text-[#d0c5af]"
              >
                FULL NAME
              </label>
              <Input
                id="full-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div>
              <label
                htmlFor="email-address"
                className="mb-1 block text-[11px] leading-[14px] font-medium tracking-widest uppercase text-[#d0c5af]"
              >
                EMAIL ADDRESS
              </label>
              <div className="relative flex items-center">
                <Input
                  id="email-address"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setEmailVerified(false);
                  }}
                  className="pr-24"
                />
                <button
                  type="button"
                  disabled={emailVerified || emailOtp.sending}
                  onClick={handleSendVerifyOtp}
                  className={cn(
                    "absolute right-2 px-3 py-1.5 text-xs font-semibold tracking-wider uppercase transition-opacity",
                    emailVerified
                      ? "text-emerald-400 cursor-default"
                      : "text-[#f2ca50] hover:opacity-80 disabled:opacity-50 cursor-pointer"
                  )}
                >
                  {emailVerified
                    ? "VERIFIED"
                    : emailOtp.sending
                      ? "SENDING..."
                      : "VERIFY"}
                </button>
              </div>

              <AnimatePresence>
                {otpOpen && emailOtp.otpSent && !emailVerified && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden mt-3"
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
                      ariaPrefix="Profile email"
                      onResend={handleSendVerifyOtp}
                      onVerifyClick={handleConfirmOtp}
                      verifyButtonLabel="CONFIRM"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div>
              <label
                htmlFor="phone-number"
                className="mb-1 block text-[11px] leading-[14px] font-medium tracking-widest uppercase text-[#d0c5af]"
              >
                PHONE NUMBER
              </label>
              <Input
                id="phone-number"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="md:col-span-2">
              <label
                htmlFor="shipping-address"
                className="mb-1 block text-[11px] leading-[14px] font-medium tracking-widest uppercase text-[#d0c5af]"
              >
                SHIPPING ADDRESS
              </label>
              <Textarea
                id="shipping-address"
                rows={3}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </div>

          <div className="mt-2 flex flex-col sm:flex-row-reverse items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="w-full sm:flex-1 rounded-lg bg-[#d4af37] px-6 py-3.5 text-[13px] leading-[16px] font-semibold tracking-widest uppercase text-[#131313] shadow-lg hover:bg-[#f2ca50] active:scale-[0.99] disabled:opacity-70 transition-all duration-200 cursor-pointer"
            >
              {saving ? "SAVING CHANGES..." : "SAVE CHANGES"}
            </button>
            <Link
              to="/profile"
              className="w-full sm:w-auto rounded-lg border border-[#4d4635]/50 px-6 py-3.5 text-center text-[13px] font-semibold tracking-[0.08em] text-[#d0c5af] hover:border-[#d4af37]/50 hover:text-[#d4af37] transition-colors duration-200"
            >
              Cancel
            </Link>
          </div>
        </form>
      </main>

      <AppFooter />
    </div>
  );
}
