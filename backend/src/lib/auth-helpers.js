export function parseShippingAddress(rawAddress) {
  const trimmed = (rawAddress ?? "").trim();
  if (!trimmed) {
    return { shippingAddressLine: "", shippingCityPin: "" };
  }

  const parts = trimmed
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length >= 3) {
    return {
      shippingAddressLine: parts.slice(0, -2).join(", "),
      shippingCityPin: parts.slice(-2).join(", "),
    };
  }
  if (parts.length === 2) {
    return {
      shippingAddressLine: parts[0],
      shippingCityPin: parts[1],
    };
  }
  return {
    shippingAddressLine: trimmed,
    shippingCityPin: "",
  };
}

export async function findUserIdByEmail(admin, email) {
  const normalized = email.trim().toLowerCase();

  const { data: profile } = await admin
    .from("profiles")
    .select("id")
    .ilike("email", normalized)
    .maybeSingle();

  if (profile?.id) return profile.id;

  let page = 1;
  while (page <= 10) {
    const { data, error } = await admin.auth.admin.listUsers({
      page,
      perPage: 200,
    });
    if (error || !data?.users?.length) break;

    const match = data.users.find(
      (u) => u.email?.toLowerCase() === normalized
    );
    if (match) return match.id;
    if (data.users.length < 200) break;
    page += 1;
  }

  return null;
}

export async function uploadDataUrlAvatarServer(admin, userId, avatarDataUrl) {
  const trimmed = avatarDataUrl?.trim();
  if (!trimmed) return "/images/logo-a.png";
  if (!trimmed.startsWith("data:image/")) return trimmed;

  const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/.exec(trimmed);
  if (!match) return "/images/logo-a.png";

  const contentType = match[1];
  const base64Body = match[2];
  const ext = contentType.includes("png")
    ? "png"
    : contentType.includes("webp")
      ? "webp"
      : "jpg";
  const filePath = `${userId}/avatar.${ext}`;

  try {
    const buffer = Buffer.from(base64Body, "base64");
    const { error } = await admin.storage
      .from("avatars")
      .upload(filePath, buffer, { contentType, upsert: true });

    if (error) return trimmed;

    const { data } = admin.storage.from("avatars").getPublicUrl(filePath);
    return data?.publicUrl ? `${data.publicUrl}?t=${Date.now()}` : trimmed;
  } catch {
    return trimmed;
  }
}
