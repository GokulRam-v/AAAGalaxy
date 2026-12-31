import { Router } from "express";
import {
  findUserIdByEmail,
  parseShippingAddress,
  uploadDataUrlAvatarServer,
} from "../lib/auth-helpers.js";
import { createAdminClient, createAnonClient } from "../lib/supabase.js";
import { getOtpConfig } from "../otp/config.js";
import { verifyVerificationToken } from "../otp/store.js";
import { isValidEmail, normalizeEmail } from "../otp/validation.js";

const router = Router();

router.post("/email-exists", async (req, res) => {
  const body = req.body ?? {};
  const rawEmail = typeof body.email === "string" ? body.email : "";
  if (!isValidEmail(rawEmail)) {
    return res
      .status(400)
      .json({ ok: false, message: "Please enter a valid email address." });
  }

  const admin = createAdminClient();
  if (!admin) {
    return res.json({ ok: true, known: false, exists: false });
  }

  const email = normalizeEmail(rawEmail);
  const existingId = await findUserIdByEmail(admin, email);
  return res.json({ ok: true, known: true, exists: Boolean(existingId) });
});

router.post("/signup", async (req, res) => {
  const body = req.body ?? {};
  const fullName =
    typeof body.fullName === "string" ? body.fullName.trim() : "";
  const rawEmail = typeof body.email === "string" ? body.email : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";
  const shippingAddress =
    typeof body.shippingAddress === "string" ? body.shippingAddress : "";
  const avatar = typeof body.avatar === "string" ? body.avatar : undefined;
  const emailVerificationToken =
    typeof body.emailVerificationToken === "string"
      ? body.emailVerificationToken.trim()
      : "";

  if (fullName.length < 2) {
    return res
      .status(400)
      .json({ ok: false, error: "Please enter your full name." });
  }
  if (!isValidEmail(rawEmail)) {
    return res
      .status(400)
      .json({ ok: false, error: "Please enter a valid email address." });
  }
  if (phone.replace(/\D/g, "").length < 10) {
    return res
      .status(400)
      .json({ ok: false, error: "Please enter a valid 10-digit phone number." });
  }
  if (!password || password.length < 6) {
    return res
      .status(400)
      .json({ ok: false, error: "Password must be at least 6 characters." });
  }

  const email = normalizeEmail(rawEmail);
  const otpConfig = getOtpConfig();
  if (
    !emailVerificationToken ||
    !verifyVerificationToken(
      otpConfig.secret,
      emailVerificationToken,
      email,
      "signup"
    )
  ) {
    return res.status(400).json({
      ok: false,
      error:
        "Email verification expired or invalid. Please verify your 6-digit OTP again.",
    });
  }

  const { shippingAddressLine, shippingCityPin } =
    parseShippingAddress(shippingAddress);
  const displayName = fullName.split(/\s+/)[0] || fullName;

  const supabase = createAnonClient();
  const admin = createAdminClient();

  if (admin) {
    const existingId = await findUserIdByEmail(admin, email);
    if (existingId) {
      return res.status(409).json({
        ok: false,
        error: "An account with this email already exists. Please sign in.",
      });
    }

    const { data: created, error: createError } =
      await admin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: {
          full_name: fullName,
          phone,
          shipping_address_line: shippingAddressLine,
          shipping_city_pin: shippingCityPin,
          email_verified: true,
          avatar_url: "/images/logo-a.png",
        },
      });

    if (createError || !created.user) {
      return res.status(400).json({
        ok: false,
        error: createError?.message ?? "Unable to create Supabase user.",
      });
    }

    const finalAvatarUrl = await uploadDataUrlAvatarServer(
      admin,
      created.user.id,
      avatar
    );

    await admin
      .from("profiles")
      .update({
        full_name: fullName,
        display_name: displayName,
        phone,
        shipping_address_line: shippingAddressLine,
        shipping_city_pin: shippingCityPin,
        email_verified: true,
        avatar_url: finalAvatarUrl,
        updated_at: new Date().toISOString(),
      })
      .eq("id", created.user.id);

    const { data: signInData, error: signInError } =
      await supabase.auth.signInWithPassword({ email, password });

    if (signInError || !signInData.session) {
      return res.status(201).json({
        ok: true,
        requiresEmailConfirmation: false,
        signedIn: false,
        message: "Account created! Please sign in with your email and password.",
      });
    }

    return res.status(201).json({
      ok: true,
      requiresEmailConfirmation: false,
      signedIn: true,
      userId: created.user.id,
      session: signInData.session,
    });
  }

  // Fallback without SUPABASE_SERVICE_ROLE_KEY
  const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        phone,
        shipping_address_line: shippingAddressLine,
        shipping_city_pin: shippingCityPin,
        email_verified: true,
        avatar_url: avatar?.startsWith("data:image/")
          ? avatar
          : "/images/logo-a.png",
      },
    },
  });

  if (signUpError) {
    return res.status(400).json({ ok: false, error: signUpError.message });
  }

  if (
    signUpData.user &&
    Array.isArray(signUpData.user.identities) &&
    signUpData.user.identities.length === 0
  ) {
    return res.status(409).json({
      ok: false,
      error: "An account with this email already exists. Please sign in.",
    });
  }

  if (signUpData.session && signUpData.user) {
    const authedSupabase = createAnonClient();
    await authedSupabase.auth.setSession(signUpData.session);
    await authedSupabase
      .from("profiles")
      .update({
        full_name: fullName,
        display_name: displayName,
        phone,
        shipping_address_line: shippingAddressLine,
        shipping_city_pin: shippingCityPin,
        email_verified: true,
        avatar_url: avatar?.trim() || "/images/logo-a.png",
        updated_at: new Date().toISOString(),
      })
      .eq("id", signUpData.user.id);

    return res.status(201).json({
      ok: true,
      requiresEmailConfirmation: false,
      signedIn: true,
      userId: signUpData.user.id,
      session: signUpData.session,
    });
  }

  return res.status(201).json({
    ok: true,
    requiresEmailConfirmation: true,
    signedIn: false,
    message:
      "Account created! Confirm the Supabase verification email sent to your inbox before signing in.",
  });
});

router.post("/otp-signin", async (req, res) => {
  const body = req.body ?? {};
  const rawEmail = typeof body.email === "string" ? body.email : "";
  const verificationToken =
    typeof body.verificationToken === "string"
      ? body.verificationToken.trim()
      : "";

  if (!isValidEmail(rawEmail)) {
    return res
      .status(400)
      .json({ ok: false, error: "Please enter a valid email address." });
  }

  const email = normalizeEmail(rawEmail);
  const otpConfig = getOtpConfig();
  if (
    !verificationToken ||
    !verifyVerificationToken(otpConfig.secret, verificationToken, email, "login")
  ) {
    return res.status(400).json({
      ok: false,
      error: "Invalid or expired OTP verification. Please request a new code.",
    });
  }

  const admin = createAdminClient();
  if (!admin) {
    return res.status(503).json({
      ok: false,
      error:
        "Passwordless 6-digit OTP sign-in requires SUPABASE_SERVICE_ROLE_KEY in your backend or frontend env file.",
    });
  }

  let userId = await findUserIdByEmail(admin, email);
  if (!userId) {
    const seedName = email.split("@")[0] || "Member";
    const firstPart = seedName.split(/[._-]/)[0] || "Member";
    const displayName =
      firstPart.charAt(0).toUpperCase() + firstPart.slice(1);

    const { data: created, error: createError } =
      await admin.auth.admin.createUser({
        email,
        email_confirm: true,
        user_metadata: {
          full_name: displayName,
          email_verified: true,
          avatar_url: "/images/logo-a.png",
        },
      });

    if (createError || !created.user) {
      return res.status(500).json({
        ok: false,
        error: createError?.message ?? "Unable to create member session.",
      });
    }
    userId = created.user.id;
  } else {
    await admin
      .from("profiles")
      .update({ email_verified: true, updated_at: new Date().toISOString() })
      .eq("id", userId);
  }

  const { data: linkData, error: linkError } =
    await admin.auth.admin.generateLink({
      type: "magiclink",
      email,
    });

  const hashedToken = linkData?.properties?.hashed_token;
  if (linkError || !hashedToken) {
    return res.status(500).json({
      ok: false,
      error: linkError?.message ?? "Failed to initialize authenticated session.",
    });
  }

  const supabase = createAnonClient();
  const { data: verifyData, error: verifyError } =
    await supabase.auth.verifyOtp({
      type: "magiclink",
      token_hash: hashedToken,
    });

  if (verifyError || !verifyData.session) {
    return res.status(500).json({
      ok: false,
      error: verifyError?.message ?? "Unable to issue user session.",
    });
  }

  return res.json({
    ok: true,
    userId,
    session: verifyData.session,
  });
});

router.post("/reset-password", async (req, res) => {
  const body = req.body ?? {};
  const rawEmail = typeof body.email === "string" ? body.email : "";
  const newPassword =
    typeof body.newPassword === "string" ? body.newPassword : "";
  const verificationToken =
    typeof body.verificationToken === "string"
      ? body.verificationToken.trim()
      : "";

  if (!isValidEmail(rawEmail)) {
    return res
      .status(400)
      .json({ ok: false, error: "Please enter a valid email address." });
  }
  if (!newPassword || newPassword.length < 6) {
    return res
      .status(400)
      .json({ ok: false, error: "New password must be at least 6 characters." });
  }

  const email = normalizeEmail(rawEmail);
  const otpConfig = getOtpConfig();
  if (
    !verificationToken ||
    !verifyVerificationToken(
      otpConfig.secret,
      verificationToken,
      email,
      "forgot-password"
    )
  ) {
    return res.status(400).json({
      ok: false,
      error: "Invalid or expired OTP verification. Please request a new code.",
    });
  }

  const admin = createAdminClient();
  if (!admin) {
    return res.status(503).json({
      ok: false,
      error:
        "Password reset via Gmail OTP requires SUPABASE_SERVICE_ROLE_KEY in your env file.",
    });
  }

  const userId = await findUserIdByEmail(admin, email);
  if (!userId) {
    return res.status(404).json({
      ok: false,
      error: "No member account found for this email address.",
    });
  }

  const { error: updateError } = await admin.auth.admin.updateUserById(userId, {
    password: newPassword,
    email_confirm: true,
  });

  if (updateError) {
    return res.status(400).json({ ok: false, error: updateError.message });
  }

  await admin
    .from("profiles")
    .update({ email_verified: true, updated_at: new Date().toISOString() })
    .eq("id", userId);

  return res.json({
    ok: true,
    message: "Password updated — please sign in with your new password.",
  });
});

export default router;
