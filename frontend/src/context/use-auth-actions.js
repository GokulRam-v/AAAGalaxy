import { useCallback } from "react";
import { apiFetch } from "@/lib/api-client";
import { uploadAvatarDataUrlBrowser } from "@/lib/supabase/store-api";
import { isValidEmail, normalizeEmail } from "@/otp/validation";

/**
 * Provides authentication, password recovery, and profile update actions backed by Supabase + Express API.
 */
export function useAuthActions({
  supabase,
  stateRef,
  setState,
  hydrateAuthenticatedUser,
  setBuyNowItem,
  showToast,
}) {
  const updateProfile = useCallback(
    async (updates) => {
      const prevProfile = stateRef.current.profile;
      const nextFullName = updates.fullName ?? prevProfile.fullName;
      const derivedFirst =
        nextFullName.trim().split(/\s+/)[0] ||
        prevProfile.displayName ||
        "Member";

      let finalAvatar = updates.avatar ?? prevProfile.avatar;
      const userId = stateRef.current.authUserId;
      if (userId && updates.avatar?.startsWith("data:image/")) {
        finalAvatar = await uploadAvatarDataUrlBrowser(
          supabase,
          userId,
          updates.avatar
        );
      }

      const nextProfile = {
        ...prevProfile,
        ...updates,
        avatar: finalAvatar,
        displayName: updates.displayName ?? derivedFirst,
      };

      setState((prev) => ({
        ...prev,
        profile: nextProfile,
      }));

      if (userId) {
        await supabase
          .from("profiles")
          .update({
            full_name: nextProfile.fullName,
            display_name: nextProfile.displayName,
            email: nextProfile.email,
            email_verified: nextProfile.emailVerified,
            phone: nextProfile.phone,
            shipping_address_line: nextProfile.shippingAddressLine,
            shipping_city_pin: nextProfile.shippingCityPin,
            avatar_url: nextProfile.avatar,
            updated_at: new Date().toISOString(),
          })
          .eq("id", userId);
      }
    },
    [setState, stateRef, supabase]
  );

  const hasAccountForEmail = useCallback(async (emailInput) => {
    try {
      const res = await apiFetch("/api/auth/email-exists", {
        method: "POST",
        body: JSON.stringify({ email: normalizeEmail(emailInput) }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        return {
          known: Boolean(data.known),
          exists: Boolean(data.exists),
        };
      }
    } catch {
      // Allow form submission if lookup cannot reach backend
    }
    return { known: false, exists: false };
  }, []);

  const signInWithPassword = useCallback(
    async (emailInput, passwordInput) => {
      const normalizedEmail = normalizeEmail(emailInput);
      if (!isValidEmail(normalizedEmail)) {
        return { ok: false, error: "Please enter a valid email address." };
      }
      if (!passwordInput || passwordInput.length < 6) {
        return {
          ok: false,
          error: "Password must be at least 6 characters.",
        };
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password: passwordInput,
      });

      if (error || !data.user) {
        return {
          ok: false,
          error: error?.message ?? "Invalid email or password.",
        };
      }

      await hydrateAuthenticatedUser(undefined, undefined, true);
      showToast(
        `Welcome back, ${stateRef.current.profile.displayName || "Royal Member"}`
      );
      return { ok: true };
    },
    [hydrateAuthenticatedUser, showToast, stateRef, supabase]
  );

  const signInWithOtp = useCallback(
    async (emailInput, otpCode, verificationToken) => {
      const normalizedEmail = normalizeEmail(emailInput);
      if (!isValidEmail(normalizedEmail)) {
        return { ok: false, error: "Please enter a valid email address." };
      }
      if (otpCode.replace(/\D/g, "").length !== 6) {
        return { ok: false, error: "Please enter the 6-digit OTP code." };
      }
      if (!verificationToken || !verificationToken.trim()) {
        return {
          ok: false,
          error: "Please verify your 6-digit email OTP first.",
        };
      }

      try {
        const res = await apiFetch("/api/auth/otp-signin", {
          method: "POST",
          body: JSON.stringify({
            email: normalizedEmail,
            verificationToken,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          return {
            ok: false,
            error: data.error ?? "Unable to sign in with OTP.",
          };
        }

        if (data.session) {
          await supabase.auth.setSession(data.session);
        }

        await hydrateAuthenticatedUser(undefined, undefined, true);
        showToast(
          `Welcome back, ${stateRef.current.profile.displayName || "Royal Member"}`
        );
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error during OTP sign-in." };
      }
    },
    [hydrateAuthenticatedUser, showToast, stateRef, supabase]
  );

  const signInDemoMember = useCallback(async () => {
    const res = await signInWithPassword(
      "ananya.sharma@example.com",
      "password123"
    );
    if (!res.ok) {
      return {
        ok: false,
        error:
          "Demo user is not registered in Supabase Auth yet — please create an account via Sign Up.",
      };
    }
    return res;
  }, [signInWithPassword]);

  const signUp = useCallback(
    async (payload) => {
      try {
        const res = await apiFetch("/api/auth/signup", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        const data = await res.json();

        if (!res.ok || !data.ok) {
          return {
            ok: false,
            error: data.error ?? "Unable to create account.",
          };
        }

        if (data.requiresEmailConfirmation || !data.signedIn) {
          showToast(data.message ?? "Account created! Check your email.");
          return {
            ok: true,
            requiresEmailConfirmation: Boolean(data.requiresEmailConfirmation),
            message: data.message,
          };
        }

        if (data.session) {
          await supabase.auth.setSession(data.session);
        }

        await hydrateAuthenticatedUser(undefined, undefined, true);
        const firstName = payload.fullName.trim().split(/\s+/)[0] || "Member";
        showToast(`Welcome to AAA Galaxy, ${firstName} (+250 pts)`);
        return { ok: true };
      } catch {
        return {
          ok: false,
          error: "Network error while creating your account.",
        };
      }
    },
    [hydrateAuthenticatedUser, showToast, supabase]
  );

  const resetPassword = useCallback(
    async (emailInput, otpCode, newPassword, verificationToken) => {
      const normalizedEmail = normalizeEmail(emailInput);
      if (!isValidEmail(normalizedEmail)) {
        return { ok: false, error: "Please enter a valid email address." };
      }
      if (otpCode.replace(/\D/g, "").length !== 6) {
        return { ok: false, error: "Please enter the 6-digit OTP code." };
      }
      if (!verificationToken || !verificationToken.trim()) {
        return {
          ok: false,
          error: "Please verify your 6-digit email OTP first.",
        };
      }
      if (!newPassword || newPassword.length < 6) {
        return {
          ok: false,
          error: "New password must be at least 6 characters.",
        };
      }

      try {
        const res = await apiFetch("/api/auth/reset-password", {
          method: "POST",
          body: JSON.stringify({
            email: normalizedEmail,
            newPassword,
            verificationToken,
          }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          return {
            ok: false,
            error: data.error ?? "Unable to reset password.",
          };
        }

        showToast(
          data.message ??
            "Password updated — please sign in with your new password"
        );
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error while resetting password." };
      }
    },
    [showToast]
  );

  const signOut = useCallback(async () => {
    await supabase.auth.signOut();
    setBuyNowItem(null);
    showToast("Signed out of your Royal Member session");
  }, [setBuyNowItem, showToast, supabase]);

  return {
    updateProfile,
    hasAccountForEmail,
    signInWithPassword,
    signInWithOtp,
    signInDemoMember,
    signUp,
    resetPassword,
    signOut,
  };
}
