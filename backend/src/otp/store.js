import crypto from "node:crypto";

const globalForOtpStore = globalThis;

function getMemoryState() {
  if (!globalForOtpStore.__aaaGalaxyOtpMemoryState) {
    globalForOtpStore.__aaaGalaxyOtpMemoryState = {
      recordsByJti: new Map(),
      latestJtiByKey: new Map(),
      usedJtis: new Map(),
      sendTimestampsByEmail: new Map(),
    };
  }
  return globalForOtpStore.__aaaGalaxyOtpMemoryState;
}

function makeKey(email, purpose) {
  return `${email}:${purpose}`;
}

export function generateSixDigitOtp() {
  return crypto.randomInt(100000, 1000000).toString();
}

export function computeOtpHash(secret, nonce, email, purpose, otp) {
  return crypto
    .createHmac("sha256", secret)
    .update(`${nonce}:${email}:${purpose}:${otp}`)
    .digest("hex");
}

function signData(secret, data) {
  return crypto.createHmac("sha256", secret).update(data).digest("base64url");
}

function safeEqualText(a, b) {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function createChallengeToken(secret, record) {
  const payload = {
    jti: record.jti,
    nonce: record.nonce,
    email: record.email,
    purpose: record.purpose,
    codeHash: record.codeHash,
    exp: record.expiresAt,
    maxAttempts: record.maxAttempts,
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url"
  );
  const sig = signData(secret, encoded);
  return `${encoded}.${sig}`;
}

export function parseChallengeToken(secret, token) {
  const dotIndex = token.indexOf(".");
  if (dotIndex <= 0) return null;
  const encoded = token.slice(0, dotIndex);
  const sig = token.slice(dotIndex + 1);
  if (!encoded || !sig) return null;

  const expectedSig = signData(secret, encoded);
  if (!safeEqualText(sig, expectedSig)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    );
    if (
      !parsed ||
      typeof parsed.jti !== "string" ||
      typeof parsed.nonce !== "string" ||
      typeof parsed.email !== "string" ||
      typeof parsed.purpose !== "string" ||
      typeof parsed.codeHash !== "string" ||
      typeof parsed.exp !== "number"
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function createVerificationToken(secret, email, purpose) {
  const payload = Buffer.from(
    JSON.stringify({
      email,
      purpose,
      verifiedAt: Date.now(),
      exp: Date.now() + 15 * 60 * 1000,
    }),
    "utf8"
  ).toString("base64url");
  const sig = signData(secret, `verified:${payload}`);
  return `${payload}.${sig}`;
}

export function verifyVerificationToken(
  secret,
  token,
  expectedEmail,
  expectedPurpose,
  now = Date.now()
) {
  const dotIndex = token.indexOf(".");
  if (dotIndex <= 0) return false;
  const payload = token.slice(0, dotIndex);
  const sig = token.slice(dotIndex + 1);
  if (!payload || !sig) return false;

  const expectedSig = signData(secret, `verified:${payload}`);
  if (!safeEqualText(sig, expectedSig)) return false;

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    );
    if (
      typeof parsed.email !== "string" ||
      typeof parsed.purpose !== "string" ||
      typeof parsed.exp !== "number"
    ) {
      return false;
    }
    return (
      parsed.email.toLowerCase() === expectedEmail.trim().toLowerCase() &&
      parsed.purpose === expectedPurpose &&
      now <= parsed.exp
    );
  } catch {
    return false;
  }
}

export function pruneExpiredEntries(now = Date.now()) {
  const state = getMemoryState();
  for (const [jti, record] of state.recordsByJti.entries()) {
    if (record.expiresAt < now) {
      state.recordsByJti.delete(jti);
      const key = makeKey(record.email, record.purpose);
      if (state.latestJtiByKey.get(key) === jti) {
        state.latestJtiByKey.delete(key);
      }
    }
  }
  for (const [jti, exp] of state.usedJtis.entries()) {
    if (exp < now) {
      state.usedJtis.delete(jti);
    }
  }
}

export function checkSendLimits(email, purpose, config, now = Date.now()) {
  pruneExpiredEntries(now);
  const state = getMemoryState();
  const key = makeKey(email, purpose);

  const existingJti = state.latestJtiByKey.get(key);
  if (existingJti) {
    const existing = state.recordsByJti.get(existingJti);
    if (existing && !existing.used && existing.resendAvailableAt > now) {
      const retryAfterSeconds = Math.ceil(
        (existing.resendAvailableAt - now) / 1000
      );
      return {
        allowed: false,
        retryAfterSeconds,
        reason: `Please wait ${retryAfterSeconds}s before requesting another OTP.`,
      };
    }
  }

  const windowMs = config.rateWindowMinutes * 60 * 1000;
  const timestamps = (state.sendTimestampsByEmail.get(email) ?? []).filter(
    (ts) => now - ts < windowMs
  );
  state.sendTimestampsByEmail.set(email, timestamps);

  if (timestamps.length >= config.maxSendsPerWindow) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    return {
      allowed: false,
      retryAfterSeconds,
      reason: `Too many OTP requests for this email. Try again in ${Math.ceil(retryAfterSeconds / 60)} minute(s).`,
    };
  }

  return { allowed: true };
}

export function issueOtpRecord(email, purpose, otp, config, now = Date.now()) {
  const state = getMemoryState();
  const key = makeKey(email, purpose);
  const previousJti = state.latestJtiByKey.get(key);

  const jti = crypto.randomUUID();
  const nonce = crypto.randomBytes(16).toString("hex");
  const codeHash = computeOtpHash(config.secret, nonce, email, purpose, otp);

  const record = {
    jti,
    email,
    purpose,
    nonce,
    codeHash,
    createdAt: now,
    expiresAt: now + config.expiryMinutes * 60 * 1000,
    resendAvailableAt: now + config.resendCooldownSeconds * 1000,
    attempts: 0,
    maxAttempts: config.maxAttempts,
    used: false,
  };

  state.recordsByJti.set(jti, record);
  state.latestJtiByKey.set(key, jti);

  const timestamps = state.sendTimestampsByEmail.get(email) ?? [];
  timestamps.push(now);
  state.sendTimestampsByEmail.set(email, timestamps);

  return {
    record,
    challengeToken: createChallengeToken(config.secret, record),
    previousJti,
  };
}

export function rollbackIssuedOtp(record, previousJti) {
  const state = getMemoryState();
  const key = makeKey(record.email, record.purpose);

  state.recordsByJti.delete(record.jti);
  if (state.latestJtiByKey.get(key) === record.jti) {
    if (previousJti && state.recordsByJti.has(previousJti)) {
      state.latestJtiByKey.set(key, previousJti);
    } else {
      state.latestJtiByKey.delete(key);
    }
  }

  const timestamps = state.sendTimestampsByEmail.get(record.email);
  if (timestamps && timestamps.length > 0) {
    const idx = timestamps.lastIndexOf(record.createdAt);
    if (idx !== -1) {
      timestamps.splice(idx, 1);
    }
  }
}

export function verifyOtpAgainstStore({
  email,
  purpose,
  otp,
  challengeToken,
  config,
  now = Date.now(),
}) {
  pruneExpiredEntries(now);
  const state = getMemoryState();
  const key = makeKey(email, purpose);

  let record;

  if (challengeToken) {
    const parsed = parseChallengeToken(config.secret, challengeToken);
    if (!parsed) {
      return {
        ok: false,
        code: "OTP_NOT_FOUND",
        message: "Invalid OTP session. Please request a new code.",
      };
    }
    if (parsed.email !== email || parsed.purpose !== purpose) {
      return {
        ok: false,
        code: "OTP_NOT_FOUND",
        message: "Email does not match the active OTP request.",
      };
    }
    if (state.usedJtis.has(parsed.jti)) {
      return {
        ok: false,
        code: "OTP_ALREADY_USED",
        message:
          "This verification code has already been used. Please request a new one.",
      };
    }

    const stored = state.recordsByJti.get(parsed.jti);
    if (stored) {
      record = stored;
    } else {
      record = {
        jti: parsed.jti,
        email: parsed.email,
        purpose: parsed.purpose,
        nonce: parsed.nonce,
        codeHash: parsed.codeHash,
        createdAt: now,
        expiresAt: parsed.exp,
        resendAvailableAt: now,
        attempts: 0,
        maxAttempts: parsed.maxAttempts || config.maxAttempts,
        used: false,
      };
      state.recordsByJti.set(record.jti, record);
    }
  } else {
    const latestJti = state.latestJtiByKey.get(key);
    if (latestJti) {
      record = state.recordsByJti.get(latestJti);
    }
  }

  if (!record) {
    return {
      ok: false,
      code: "OTP_NOT_FOUND",
      message: "No active OTP found for this email. Please send a new code.",
    };
  }

  if (record.used || state.usedJtis.has(record.jti)) {
    return {
      ok: false,
      code: "OTP_ALREADY_USED",
      message:
        "This verification code has already been used. Please request a new one.",
    };
  }

  if (now > record.expiresAt) {
    state.recordsByJti.delete(record.jti);
    if (state.latestJtiByKey.get(key) === record.jti) {
      state.latestJtiByKey.delete(key);
    }
    return {
      ok: false,
      code: "OTP_EXPIRED",
      message: "Your OTP has expired. Please request a fresh 6-digit code.",
    };
  }

  if (record.attempts >= record.maxAttempts) {
    return {
      ok: false,
      code: "OTP_LOCKED",
      remainingAttempts: 0,
      message:
        "Too many incorrect OTP attempts. Please request a new verification code.",
    };
  }

  const candidateHash = computeOtpHash(
    config.secret,
    record.nonce,
    email,
    purpose,
    otp
  );

  if (!safeEqualText(candidateHash, record.codeHash)) {
    record.attempts += 1;
    const remainingAttempts = Math.max(
      0,
      record.maxAttempts - record.attempts
    );
    if (remainingAttempts === 0) {
      return {
        ok: false,
        code: "OTP_LOCKED",
        remainingAttempts: 0,
        message:
          "Too many incorrect attempts. Please request a new verification code.",
      };
    }
    return {
      ok: false,
      code: "OTP_MISMATCH",
      remainingAttempts,
      message: `Incorrect 6-digit OTP. ${remainingAttempts} attempt${remainingAttempts === 1 ? "" : "s"} remaining.`,
    };
  }

  record.used = true;
  state.usedJtis.set(record.jti, record.expiresAt);
  if (state.latestJtiByKey.get(key) === record.jti) {
    state.latestJtiByKey.delete(key);
  }

  return {
    ok: true,
    verificationToken: createVerificationToken(config.secret, email, purpose),
  };
}
