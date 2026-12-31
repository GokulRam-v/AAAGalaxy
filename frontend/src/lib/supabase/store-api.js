import {
  COLLECTIONS,
  INITIAL_PROFILE,
  INITIAL_REWARDS,
  PRODUCTS,
} from "@/lib/data";

/**
 * Formats an ISO timestamp into "Today", "Yesterday", or "DD Mon YYYY".
 */
export function formatDbDateLabel(isoDate) {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "Today";

  const now = new Date();
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  ).getTime();
  const startOfTarget = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  ).getTime();
  const dayDiff = Math.round((startOfToday - startOfTarget) / 86_400_000);

  if (dayDiff === 0) return "Today";
  if (dayDiff === 1) return "Yesterday";

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function mapProductRow(row) {
  return {
    dbId: row.id,
    id: row.slug,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle,
    wishlistSubtitle: row.wishlist_subtitle,
    category: row.category,
    price: Number(row.price),
    rating: Number(row.rating),
    reviewsCount: Number(row.reviews_count),
    image: row.image_url,
    description: row.description,
    craftsmanship: {
      base: row.craftsmanship?.base ?? "",
      setting: row.craftsmanship?.setting ?? "",
      finish: row.craftsmanship?.finish ?? "",
    },
  };
}

function mapCollectionRow(row) {
  return {
    dbId: row.id,
    id: row.slug,
    title: row.title,
    description: row.description,
    price: Number(row.price),
    rating: Number(row.rating),
    image: row.image_url,
    category: row.category,
    productSlug: row.product_slug ?? "maharani-kundan-choker",
  };
}

/**
 * Loads public catalog tables (products, collections, loyalty_rewards) from Supabase,
 * falling back to local defaults if a table has not been seeded yet.
 */
export async function fetchPublicCatalog(supabase) {
  const [productsRes, collectionsRes, rewardsRes] = await Promise.all([
    supabase
      .from("products")
      .select(
        "id, slug, title, subtitle, wishlist_subtitle, category, price, rating, reviews_count, image_url, description, craftsmanship, is_active"
      )
      .eq("is_active", true)
      .order("created_at", { ascending: true }),
    supabase
      .from("collections")
      .select(
        "id, slug, title, description, price, rating, image_url, category, product_slug, sort_order"
      )
      .order("sort_order", { ascending: true }),
    supabase
      .from("loyalty_rewards")
      .select("id, slug, title, points_cost, is_active, sort_order")
      .eq("is_active", true)
      .order("sort_order", { ascending: true }),
  ]);

  const products =
    !productsRes.error && productsRes.data && productsRes.data.length > 0
      ? productsRes.data.map(mapProductRow)
      : PRODUCTS;

  const collections =
    !collectionsRes.error &&
    collectionsRes.data &&
    collectionsRes.data.length > 0
      ? collectionsRes.data.map(mapCollectionRow)
      : COLLECTIONS;

  const rewards =
    !rewardsRes.error && rewardsRes.data && rewardsRes.data.length > 0
      ? rewardsRes.data.map((row) => ({
          dbId: row.id,
          id: row.slug,
          title: row.title,
          pointsCost: Number(row.points_cost),
          claimed: false,
        }))
      : INITIAL_REWARDS.map((r) => ({ ...r, claimed: false }));

  return { products, collections, rewards };
}

/**
 * Fetches or initializes the signed-in user's row in `public.profiles`.
 */
export async function ensureProfileForUser(supabase, user) {
  const { data: existing } = await supabase
    .from("profiles")
    .select(
      "id, full_name, display_name, email, email_verified, phone, shipping_address_line, shipping_city_pin, avatar_url, member_id, tier"
    )
    .eq("id", user.id)
    .maybeSingle();

  if (existing) {
    return {
      fullName: existing.full_name || "Royal Member",
      displayName:
        existing.display_name ||
        existing.full_name?.split(/\s+/)[0] ||
        "Member",
      email: existing.email || user.email || "",
      emailVerified: Boolean(existing.email_verified),
      phone: existing.phone || "",
      shippingAddressLine: existing.shipping_address_line || "",
      shippingCityPin: existing.shipping_city_pin || "",
      avatar: existing.avatar_url || "/images/logo-a.png",
      memberId: existing.member_id,
      tier: existing.tier || "Royal Member",
    };
  }

  const meta = user.user_metadata ?? {};
  const rawName =
    (typeof meta.full_name === "string" && meta.full_name.trim()) ||
    user.email?.split("@")[0] ||
    "Member";
  const displayName = rawName.split(/\s+/)[0] || "Member";
  const memberId = `AAA-${Math.floor(1000 + Math.random() * 8999)}-${Math.floor(100 + Math.random() * 899)}`;

  const fallbackRow = {
    id: user.id,
    full_name: rawName,
    display_name: displayName,
    email: user.email ?? "",
    email_verified: Boolean(user.email_confirmed_at || meta.email_verified),
    phone: typeof meta.phone === "string" ? meta.phone : "",
    shipping_address_line:
      typeof meta.shipping_address_line === "string"
        ? meta.shipping_address_line
        : "",
    shipping_city_pin:
      typeof meta.shipping_city_pin === "string" ? meta.shipping_city_pin : "",
    avatar_url:
      typeof meta.avatar_url === "string" && meta.avatar_url
        ? meta.avatar_url
        : "/images/logo-a.png",
    member_id: memberId,
    tier: "Royal Member",
  };

  await supabase.from("profiles").upsert(fallbackRow, { onConflict: "id" });

  return {
    ...INITIAL_PROFILE,
    fullName: fallbackRow.full_name,
    displayName: fallbackRow.display_name,
    email: fallbackRow.email,
    emailVerified: fallbackRow.email_verified,
    phone: fallbackRow.phone,
    shippingAddressLine: fallbackRow.shipping_address_line,
    shippingCityPin: fallbackRow.shipping_city_pin,
    avatar: fallbackRow.avatar_url,
    memberId: fallbackRow.member_id,
    tier: fallbackRow.tier,
  };
}

/**
 * Loads all personal tables for an authenticated user (profile, cart, wishlist, orders, loyalty).
 */
export async function fetchUserStoreState(
  supabase,
  user,
  baseRewards,
  catalogProducts
) {
  const [
    profile,
    cartRes,
    wishlistRes,
    ordersRes,
    loyaltyRes,
    redemptionsRes,
    ledgerRes,
  ] = await Promise.all([
    ensureProfileForUser(supabase, user),
    supabase
      .from("cart_items")
      .select("id, product_id, quantity")
      .eq("user_id", user.id)
      .order("created_at", { ascending: true }),
    supabase
      .from("wishlist_items")
      .select("id, product_id")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("orders")
      .select(
        "id, order_number, status, items_count, items_summary, total_paid, stamp_earned, payment_method, shipping_name, shipping_address, created_at"
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
    supabase
      .from("loyalty_accounts")
      .select("user_id, stamps, points")
      .eq("user_id", user.id)
      .maybeSingle(),
    supabase
      .from("reward_redemptions")
      .select("id, reward_id, points_spent, status, redeemed_at")
      .eq("user_id", user.id)
      .in("status", ["claimed", "applied", "fulfilled"]),
    supabase
      .from("points_ledger")
      .select("id, title, points, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const byDbId = new Map();
  for (const p of catalogProducts) {
    if (p.dbId) byDbId.set(p.dbId, p);
  }

  const cart = [];
  for (const row of cartRes.data ?? []) {
    const prod = byDbId.get(row.product_id);
    if (!prod) continue;
    cart.push({
      productId: prod.id,
      productDbId: prod.dbId,
      slug: prod.slug,
      title: prod.title,
      subtitle: prod.subtitle,
      price: prod.price,
      quantity: row.quantity,
      image: prod.image,
    });
  }

  const wishlistIds = [];
  for (const row of wishlistRes.data ?? []) {
    const prod = byDbId.get(row.product_id);
    if (prod) wishlistIds.push(prod.id);
  }

  const orders = (ordersRes.data ?? []).map((row) => ({
    dbId: row.id,
    id: row.order_number,
    dateLabel: formatDbDateLabel(row.created_at),
    status: row.status,
    itemsCount: Number(row.items_count),
    itemsSummary: row.items_summary,
    totalPaid: Number(row.total_paid),
    stampEarned: Boolean(row.stamp_earned),
    paymentMethod: row.payment_method,
    shippingName: row.shipping_name,
    shippingAddress: row.shipping_address,
  }));

  const stamps = loyaltyRes.data ? Number(loyaltyRes.data.stamps) : 0;
  const points = loyaltyRes.data ? Number(loyaltyRes.data.points) : 0;

  const claimedRewardDbIds = new Set(
    (redemptionsRes.data ?? []).map((r) => r.reward_id)
  );
  const rewards = baseRewards.map((reward) => ({
    ...reward,
    claimed: reward.dbId ? claimedRewardDbIds.has(reward.dbId) : false,
  }));

  const pointsHistory = (ledgerRes.data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    date: formatDbDateLabel(row.created_at),
    points: Number(row.points),
  }));

  return {
    profile,
    cart,
    wishlistIds,
    orders,
    stamps,
    points,
    rewards,
    pointsHistory,
  };
}

/**
 * Merges guest localStorage cart/wishlist items into Supabase once a user signs in.
 */
export async function mergeGuestShoppingData(
  supabase,
  userId,
  guestCart,
  guestWishlistIds,
  catalogProducts
) {
  const bySlug = new Map(catalogProducts.map((p) => [p.slug, p]));

  if (guestCart.length > 0) {
    const { data: existingCart } = await supabase
      .from("cart_items")
      .select("product_id, quantity")
      .eq("user_id", userId);

    const existingQtyByDbId = new Map(
      (existingCart ?? []).map((r) => [r.product_id, r.quantity])
    );

    const upserts = [];
    for (const item of guestCart) {
      const prod = bySlug.get(item.slug || item.productId);
      if (!prod?.dbId) continue;
      const prevQty = existingQtyByDbId.get(prod.dbId) ?? 0;
      upserts.push({
        user_id: userId,
        product_id: prod.dbId,
        quantity: prevQty + item.quantity,
      });
    }

    if (upserts.length > 0) {
      await supabase
        .from("cart_items")
        .upsert(upserts, { onConflict: "user_id,product_id" });
    }
  }

  if (guestWishlistIds.length > 0) {
    const inserts = [];
    for (const idOrSlug of guestWishlistIds) {
      const prod = bySlug.get(idOrSlug);
      if (!prod?.dbId) continue;
      inserts.push({
        user_id: userId,
        product_id: prod.dbId,
      });
    }
    if (inserts.length > 0) {
      await supabase.from("wishlist_items").upsert(inserts, {
        onConflict: "user_id,product_id",
        ignoreDuplicates: true,
      });
    }
  }
}

/**
 * Uploads a compressed avatar data URL from the browser to Supabase Storage `avatars` bucket.
 */
export async function uploadAvatarDataUrlBrowser(
  supabase,
  userId,
  avatarDataUrl
) {
  if (!avatarDataUrl.startsWith("data:image/")) {
    return avatarDataUrl;
  }
  try {
    const response = await fetch(avatarDataUrl);
    const blob = await response.blob();
    const ext = blob.type.includes("png")
      ? "png"
      : blob.type.includes("webp")
        ? "webp"
        : "jpg";
    const filePath = `${userId}/avatar.${ext}`;

    const { error } = await supabase.storage
      .from("avatars")
      .upload(filePath, blob, {
        contentType: blob.type || "image/jpeg",
        upsert: true,
      });

    if (error) return avatarDataUrl;

    const { data } = supabase.storage.from("avatars").getPublicUrl(filePath);
    return data?.publicUrl
      ? `${data.publicUrl}?t=${Date.now()}`
      : avatarDataUrl;
  } catch {
    return avatarDataUrl;
  }
}
