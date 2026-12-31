import { Router } from "express";
import { getRequestUser } from "../lib/supabase.js";

const router = Router();

router.post("/", async (req, res) => {
  const { user, supabase } = await getRequestUser(req);
  if (!user) {
    return res.status(401).json({
      ok: false,
      code: "AUTH_REQUIRED",
      error: "Please sign in to place your order and earn loyalty stamps.",
    });
  }

  const body = req.body ?? {};
  const rawItems = Array.isArray(body.items) ? body.items : [];
  const items = rawItems
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const slug = typeof item.slug === "string" ? item.slug.trim() : "";
      const quantity =
        typeof item.quantity === "number" ? Math.floor(item.quantity) : 0;
      if (!slug || quantity <= 0) return null;
      return { slug, quantity };
    })
    .filter(Boolean);

  if (items.length === 0) {
    return res.status(400).json({ ok: false, error: "Your bag is empty." });
  }

  const promoCode =
    typeof body.promoCode === "string" ? body.promoCode.trim() || null : null;
  const paymentMethod =
    typeof body.paymentMethod === "string"
      ? body.paymentMethod.trim() || "UPI / Visa •••• 4242"
      : "UPI / Visa •••• 4242";
  const shippingName =
    typeof body.shippingName === "string" ? body.shippingName.trim() : null;
  const shippingAddress =
    typeof body.shippingAddress === "string"
      ? body.shippingAddress.trim()
      : null;
  const clearCart = body.clearCart !== false;

  const { data, error } = await supabase.rpc("place_order", {
    p_items: items,
    p_promo_code: promoCode,
    p_payment_method: paymentMethod,
    p_shipping_name: shippingName,
    p_shipping_address: shippingAddress,
    p_clear_cart: clearCart,
  });

  if (error) {
    const msg = error.message || "Unable to complete order.";
    const needsSql =
      msg.includes("Could not find the function") ||
      msg.includes("does not exist");
    return res.status(400).json({
      ok: false,
      error: needsSql
        ? "Database checkout function or products seed is missing. Run frontend/supabase/02_seed_and_rpcs.sql in Supabase SQL Editor."
        : msg,
    });
  }

  return res.json({ ok: true, ...(data ?? {}) });
});

export default router;
