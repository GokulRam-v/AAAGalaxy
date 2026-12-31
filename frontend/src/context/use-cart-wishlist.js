import { useCallback } from "react";

/**
 * Provides cart, promo-code, and wishlist actions synced with Supabase when signed in.
 */
export function useCartWishlist({
  supabase,
  stateRef,
  setState,
  showToast,
}) {
  const resolveProductDbId = useCallback(
    (productIdOrSlug) => {
      const prod = stateRef.current.products.find(
        (p) => p.id === productIdOrSlug || p.slug === productIdOrSlug
      );
      return prod?.dbId;
    },
    [stateRef]
  );

  const addToCart = useCallback(
    (product, quantity = 1) => {
      const existing = stateRef.current.cart.find(
        (c) => c.productId === product.id || c.slug === product.slug
      );
      const nextQuantity = (existing?.quantity ?? 0) + quantity;
      const productDbId = product.dbId ?? resolveProductDbId(product.slug);

      setState((prev) => {
        if (existing) {
          return {
            ...prev,
            cart: prev.cart.map((c) =>
              c.productId === product.id || c.slug === product.slug
                ? {
                    ...c,
                    quantity: nextQuantity,
                    productDbId: productDbId ?? c.productDbId,
                  }
                : c
            ),
          };
        }
        return {
          ...prev,
          cart: [
            ...prev.cart,
            {
              productId: product.id,
              productDbId,
              slug: product.slug,
              title: product.title,
              subtitle: product.subtitle,
              price: product.price,
              quantity,
              image: product.image,
            },
          ],
        };
      });

      const userId = stateRef.current.authUserId;
      if (userId && productDbId) {
        void supabase.from("cart_items").upsert(
          {
            user_id: userId,
            product_id: productDbId,
            quantity: nextQuantity,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "user_id,product_id" }
        );
      }
    },
    [resolveProductDbId, setState, stateRef, supabase]
  );

  const updateCartQty = useCallback(
    (productId, delta) => {
      const current = stateRef.current.cart.find(
        (c) => c.productId === productId
      );
      if (!current) return;
      const nextQty = Math.max(1, current.quantity + delta);
      const productDbId =
        current.productDbId ?? resolveProductDbId(current.slug);

      setState((prev) => ({
        ...prev,
        cart: prev.cart.map((c) =>
          c.productId === productId ? { ...c, quantity: nextQty } : c
        ),
      }));

      const userId = stateRef.current.authUserId;
      if (userId && productDbId) {
        void supabase
          .from("cart_items")
          .update({
            quantity: nextQty,
            updated_at: new Date().toISOString(),
          })
          .eq("user_id", userId)
          .eq("product_id", productDbId);
      }
    },
    [resolveProductDbId, setState, stateRef, supabase]
  );

  const removeFromCart = useCallback(
    (productId) => {
      const current = stateRef.current.cart.find(
        (c) => c.productId === productId
      );
      const productDbId =
        current?.productDbId ?? resolveProductDbId(productId);

      setState((prev) => ({
        ...prev,
        cart: prev.cart.filter((c) => c.productId !== productId),
      }));

      const userId = stateRef.current.authUserId;
      if (userId && productDbId) {
        void supabase
          .from("cart_items")
          .delete()
          .eq("user_id", userId)
          .eq("product_id", productDbId);
      }
    },
    [resolveProductDbId, setState, stateRef, supabase]
  );

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, cart: [], promoCode: null }));
    const userId = stateRef.current.authUserId;
    if (userId) {
      void supabase.from("cart_items").delete().eq("user_id", userId);
    }
  }, [setState, stateRef, supabase]);

  const applyPromoCode = useCallback(
    (rawCode) => {
      const code = rawCode.trim().toUpperCase();
      if (!code) {
        return { ok: false, error: "Please enter a valid promo code." };
      }
      setState((prev) => ({ ...prev, promoCode: code }));
      if (code === "ROYAL10" || code === "GALAXY10") {
        showToast(
          `Code "${code}" applied — 10% Royal privilege discount unlocked`
        );
      } else {
        showToast(
          `Code "${code}" applied — complimentary priority packaging unlocked`
        );
      }
      return { ok: true };
    },
    [setState, showToast]
  );

  const clearPromoCode = useCallback(() => {
    setState((prev) => ({ ...prev, promoCode: null }));
    showToast("Promo code removed");
  }, [setState, showToast]);

  const toggleWishlist = useCallback(
    (productId) => {
      const exists = stateRef.current.wishlistIds.includes(productId);
      const added = !exists;
      const productDbId = resolveProductDbId(productId);

      setState((prev) => ({
        ...prev,
        wishlistIds: exists
          ? prev.wishlistIds.filter((id) => id !== productId)
          : [productId, ...prev.wishlistIds],
      }));

      const userId = stateRef.current.authUserId;
      if (userId && productDbId) {
        if (added) {
          void supabase
            .from("wishlist_items")
            .upsert(
              { user_id: userId, product_id: productDbId },
              { onConflict: "user_id,product_id", ignoreDuplicates: true }
            );
        } else {
          void supabase
            .from("wishlist_items")
            .delete()
            .eq("user_id", userId)
            .eq("product_id", productDbId);
        }
      }

      return added;
    },
    [resolveProductDbId, setState, stateRef, supabase]
  );

  const removeFromWishlist = useCallback(
    (productId) => {
      const productDbId = resolveProductDbId(productId);
      setState((prev) => ({
        ...prev,
        wishlistIds: prev.wishlistIds.filter((id) => id !== productId),
      }));

      const userId = stateRef.current.authUserId;
      if (userId && productDbId) {
        void supabase
          .from("wishlist_items")
          .delete()
          .eq("user_id", userId)
          .eq("product_id", productDbId);
      }
    },
    [resolveProductDbId, setState, stateRef, supabase]
  );

  return {
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    applyPromoCode,
    clearPromoCode,
    toggleWishlist,
    removeFromWishlist,
  };
}
