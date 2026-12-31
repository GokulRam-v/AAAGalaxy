import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { apiFetch } from "@/lib/api-client";
import {
  COLLECTIONS,
  INITIAL_PROFILE,
  INITIAL_REWARDS,
  PRODUCTS,
} from "@/lib/data";
import { createClient } from "@/lib/supabase/client";
import {
  fetchPublicCatalog,
  fetchUserStoreState,
  mergeGuestShoppingData,
} from "@/lib/supabase/store-api";
import { useAuthActions } from "./use-auth-actions";
import { useCartWishlist } from "./use-cart-wishlist";

const GUEST_STORAGE_KEY = "aaa-galaxy-guest-v1";

const EMPTY_GUEST_PROFILE = {
  ...INITIAL_PROFILE,
  fullName: "",
  displayName: "Guest",
  email: "",
  emailVerified: false,
  phone: "",
  shippingAddressLine: "",
  shippingCityPin: "",
  avatar: "/images/logo-a.png",
  memberId: "GUEST",
  tier: "Royal Member",
};

const INITIAL_STATE = {
  isAuthenticated: false,
  authUserId: null,
  products: PRODUCTS,
  collections: COLLECTIONS,
  cart: [],
  wishlistIds: [],
  profile: EMPTY_GUEST_PROFILE,
  orders: [],
  stamps: 0,
  points: 0,
  rewards: INITIAL_REWARDS.map((r) => ({ ...r, claimed: false })),
  pointsHistory: [],
  paymentMethod: "UPI / Visa •••• 4242",
  promoCode: null,
  lastOrderId: "",
};

const StoreContext = createContext(null);

function readGuestStorage() {
  try {
    const raw = window.localStorage.getItem(GUEST_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeGuestStorage(state) {
  try {
    const payload = {
      cart: state.cart,
      wishlistIds: state.wishlistIds,
      paymentMethod: state.paymentMethod,
      promoCode: state.promoCode,
      profile: state.profile,
    };
    window.localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

function clearGuestShoppingStorage() {
  try {
    const current = readGuestStorage();
    const cleaned = {
      cart: [],
      wishlistIds: [],
      paymentMethod: current.paymentMethod ?? "UPI / Visa •••• 4242",
      promoCode: current.promoCode ?? null,
      profile: current.profile ?? EMPTY_GUEST_PROFILE,
    };
    window.localStorage.setItem(GUEST_STORAGE_KEY, JSON.stringify(cleaned));
  } catch {
    // Ignore
  }
}

/**
 * Global StoreProvider connecting React components to Supabase Auth, Catalog, Cart, Orders, and Loyalty.
 */
export function StoreProvider({ children }) {
  const supabase = useMemo(() => createClient(), []);
  const [state, setState] = useState(INITIAL_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [buyNowItem, setBuyNowItem] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const stateRef = useRef(state);
  stateRef.current = state;

  const showToast = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const hydrateAuthenticatedUser = useCallback(
    async (catalogProducts, baseRewards, mergeGuest = true) => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return false;

      const activeProducts = catalogProducts ?? stateRef.current.products;
      const activeRewards = baseRewards ?? stateRef.current.rewards;

      if (mergeGuest) {
        const guest = readGuestStorage();
        const guestCart = guest.cart ?? [];
        const guestWishlist = guest.wishlistIds ?? [];
        if (guestCart.length > 0 || guestWishlist.length > 0) {
          await mergeGuestShoppingData(
            supabase,
            user.id,
            guestCart,
            guestWishlist,
            activeProducts
          );
          clearGuestShoppingStorage();
        }
      }

      const userState = await fetchUserStoreState(
        supabase,
        user,
        activeRewards,
        activeProducts
      );

      setState((prev) => ({
        ...prev,
        isAuthenticated: true,
        authUserId: user.id,
        products: activeProducts,
        profile: userState.profile,
        cart: userState.cart,
        wishlistIds: userState.wishlistIds,
        orders: userState.orders,
        stamps: userState.stamps,
        points: userState.points,
        rewards: userState.rewards,
        pointsHistory: userState.pointsHistory,
        lastOrderId: userState.orders[0]?.id ?? prev.lastOrderId,
      }));
      return true;
    },
    [supabase]
  );

  useEffect(() => {
    let active = true;

    const init = async () => {
      const guest = readGuestStorage();
      const catalog = await fetchPublicCatalog(supabase);
      if (!active) return;

      setState((prev) => ({
        ...prev,
        products: catalog.products,
        collections: catalog.collections,
        rewards: catalog.rewards,
        cart: guest.cart ?? prev.cart,
        wishlistIds: guest.wishlistIds ?? prev.wishlistIds,
        paymentMethod: guest.paymentMethod ?? prev.paymentMethod,
        promoCode: guest.promoCode ?? prev.promoCode,
        profile: guest.profile
          ? { ...EMPTY_GUEST_PROFILE, ...guest.profile }
          : prev.profile,
      }));

      try {
        await hydrateAuthenticatedUser(
          catalog.products,
          catalog.rewards,
          true
        );
      } finally {
        if (active) setHydrated(true);
      }
    };

    void init();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        setState((prev) => ({
          ...prev,
          isAuthenticated: false,
          authUserId: null,
          cart: [],
          wishlistIds: [],
          orders: [],
          stamps: 0,
          points: 0,
          pointsHistory: [],
          rewards: prev.rewards.map((r) => ({ ...r, claimed: false })),
          profile: EMPTY_GUEST_PROFILE,
          lastOrderId: "",
        }));
        return;
      }

      if (event === "SIGNED_IN" || event === "USER_UPDATED") {
        void hydrateAuthenticatedUser(undefined, undefined, true);
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [supabase, hydrateAuthenticatedUser]);

  useEffect(() => {
    if (!hydrated || state.isAuthenticated) return;
    writeGuestStorage(state);
  }, [hydrated, state]);

  const refreshUserData = useCallback(async () => {
    await hydrateAuthenticatedUser(undefined, undefined, false);
  }, [hydrateAuthenticatedUser]);

  const cartWishlist = useCartWishlist({
    supabase,
    stateRef,
    setState,
    showToast,
  });

  const authActions = useAuthActions({
    supabase,
    stateRef,
    setState,
    hydrateAuthenticatedUser,
    setBuyNowItem,
    showToast,
  });

  const isWishlisted = useCallback(
    (productId) => state.wishlistIds.includes(productId),
    [state.wishlistIds]
  );

  const setPaymentMethod = useCallback((method) => {
    setState((prev) => ({ ...prev, paymentMethod: method }));
  }, []);

  const setBuyNowProduct = useCallback((product) => {
    if (!product) {
      setBuyNowItem(null);
      return;
    }
    setBuyNowItem({
      productId: product.id,
      productDbId: product.dbId,
      slug: product.slug,
      title: product.title,
      subtitle: product.subtitle,
      price: product.price,
      quantity: 1,
      image: product.image,
    });
  }, []);

  const redeemReward = useCallback(
    async (rewardId) => {
      if (!stateRef.current.authUserId) {
        showToast("Please sign in to redeem loyalty rewards");
        return false;
      }

      const reward = stateRef.current.rewards.find((r) => r.id === rewardId);
      if (
        !reward ||
        reward.claimed ||
        stateRef.current.points < reward.pointsCost
      ) {
        return false;
      }

      try {
        const res = await apiFetch("/api/loyalty/redeem", {
          method: "POST",
          body: JSON.stringify({ rewardId }),
        });
        const data = await res.json();

        if (!res.ok || !data.ok) {
          showToast(data.error ?? "Unable to redeem reward");
          return false;
        }

        setState((prev) => ({
          ...prev,
          points:
            typeof data.points === "number"
              ? data.points
              : prev.points - reward.pointsCost,
          rewards: prev.rewards.map((r) =>
            r.id === rewardId ? { ...r, claimed: true } : r
          ),
          pointsHistory: data.ledgerEntry
            ? [data.ledgerEntry, ...prev.pointsHistory]
            : prev.pointsHistory,
        }));

        showToast(
          `${reward.title} (${reward.pointsCost} pts) added to your privileges`
        );
        return true;
      } catch {
        showToast("Network error while redeeming reward");
        return false;
      }
    },
    [showToast]
  );

  const completeOrder = useCallback(
    async (useBuyNowOnly = false) => {
      if (!stateRef.current.authUserId) {
        return {
          ok: false,
          authRequired: true,
          error: "Please sign in to place your order and earn loyalty stamps.",
        };
      }

      const itemsToOrder =
        useBuyNowOnly && buyNowItem ? [buyNowItem] : stateRef.current.cart;
      if (itemsToOrder.length === 0) {
        return { ok: false, error: "Your bag is empty." };
      }

      try {
        const res = await apiFetch("/api/orders", {
          method: "POST",
          body: JSON.stringify({
            items: itemsToOrder.map((i) => ({
              slug: i.slug || i.productId,
              quantity: i.quantity,
            })),
            promoCode: stateRef.current.promoCode,
            paymentMethod: stateRef.current.paymentMethod,
            shippingName: stateRef.current.profile.fullName,
            shippingAddress: [
              stateRef.current.profile.shippingAddressLine,
              stateRef.current.profile.shippingCityPin,
            ]
              .filter(Boolean)
              .join(", "),
            clearCart: !useBuyNowOnly,
          }),
        });

        const data = await res.json();
        if (!res.ok || !data.ok || !data.order) {
          return {
            ok: false,
            authRequired: data.code === "AUTH_REQUIRED" || res.status === 401,
            error: data.error ?? "Unable to complete your order.",
          };
        }

        const newOrder = data.order;
        setState((prev) => ({
          ...prev,
          cart: useBuyNowOnly ? prev.cart : [],
          promoCode: useBuyNowOnly ? prev.promoCode : null,
          orders: [newOrder, ...prev.orders],
          stamps: typeof data.stamps === "number" ? data.stamps : prev.stamps,
          points: typeof data.points === "number" ? data.points : prev.points,
          lastOrderId: newOrder.id,
          pointsHistory:
            typeof data.earnedPoints === "number"
              ? [
                  {
                    id: `pts-${Date.now()}`,
                    title: `Order ${newOrder.id} Purchase`,
                    date: "Today",
                    points: data.earnedPoints,
                  },
                  ...prev.pointsHistory,
                ]
              : prev.pointsHistory,
        }));

        if (useBuyNowOnly) setBuyNowItem(null);

        return { ok: true, order: newOrder };
      } catch {
        return {
          ok: false,
          error: "Network error while placing order. Please try again.",
        };
      }
    },
    [buyNowItem]
  );

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  const cartSubtotal = useMemo(
    () =>
      state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [state.cart]
  );

  const promoDiscountRate = useMemo(
    () =>
      state.promoCode === "ROYAL10" || state.promoCode === "GALAXY10" ? 0.1 : 0,
    [state.promoCode]
  );

  const wishlistProducts = useMemo(
    () =>
      state.wishlistIds
        .map((id) =>
          state.products.find((p) => p.id === id || p.slug === id)
        )
        .filter(Boolean),
    [state.wishlistIds, state.products]
  );

  const value = {
    ...state,
    hydrated,
    cartCount,
    cartSubtotal,
    promoDiscountRate,
    wishlistProducts,
    buyNowItem,
    toastMessage,
    showToast,
    isWishlisted,
    setPaymentMethod,
    setBuyNowProduct,
    redeemReward,
    completeOrder,
    refreshUserData,
    ...cartWishlist,
    ...authActions,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

/**
 * React hook to access AAA Galaxy store state, auth, cart, orders, and loyalty methods.
 */
export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}
