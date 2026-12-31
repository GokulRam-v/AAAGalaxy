import React, { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Truck } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { CartItemCard } from "@/components/cart/cart-item-card";
import { OrderSummaryCard } from "@/components/cart/order-summary-card";
import { Input } from "@/components/ui/input";
import { useStore } from "@/context/store-context";

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    promoCode,
    promoDiscountRate,
    profile,
    updateCartQty,
    removeFromCart,
    applyPromoCode,
    clearPromoCode,
    updateProfile,
    showToast,
  } = useStore();

  const [promoInput, setPromoInput] = useState(promoCode ?? "");
  const [promoError, setPromoError] = useState(null);
  const discountAmount = Math.round(cartSubtotal * promoDiscountRate);
  const finalTotal = Math.max(0, cartSubtotal - discountAmount);

  const [shippingStepVisible, setShippingStepVisible] = useState(false);
  const [editingAddress, setEditingAddress] = useState(false);
  const [addrName, setAddrName] = useState(profile.fullName);
  const [addrLine, setAddrLine] = useState(profile.shippingAddressLine);
  const [addrCity, setAddrCity] = useState(profile.shippingCityPin);

  const handleOpenShippingStep = () => {
    setAddrName(profile.fullName);
    setAddrLine(profile.shippingAddressLine);
    setAddrCity(profile.shippingCityPin);
    setShippingStepVisible(true);
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    await updateProfile({
      fullName: addrName.trim() || profile.fullName,
      shippingAddressLine: addrLine.trim() || profile.shippingAddressLine,
      shippingCityPin: addrCity.trim() || profile.shippingCityPin,
    });
    setEditingAddress(false);
    showToast("Shipping address updated");
  };

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
      <AppHeader variant="storefront" showSearch={false} bagIconStyle="bag" />

      <main className="mx-auto flex-1 w-full max-w-2xl lg:max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 pb-16 space-y-6">
        <section className="flex items-baseline justify-between">
          <h1 className="font-serif text-[28px] sm:text-[34px] leading-[36px] sm:leading-[42px] font-medium tracking-[-0.02em] text-[#e5e2e1]">
            Your Bag
          </h1>
          <span className="text-[13px] leading-[16px] font-semibold tracking-[0.08em] text-[#f2ca50]">
            {cartCount === 1 ? "1 Item" : `${cartCount} Items`}
          </span>
        </section>

        {cart.length === 0 ? (
          <div className="mx-auto max-w-md rounded-xl border border-[#4d4635]/50 bg-[#1c1b1b] p-8 text-center">
            <p className="font-serif text-[22px] text-[#e5e2e1]">
              Your bag is empty
            </p>
            <p className="mt-1 text-[13px] text-[#d0c5af]">
              Discover handcrafted Kundan jewelry and bespoke resin art.
            </p>
            <Link
              to="/collections"
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#f2ca50] to-[#d4af37] px-6 py-3 text-[13px] font-semibold tracking-wider uppercase text-[#3c2f00] hover:brightness-110 transition-all"
            >
              EXPLORE COLLECTIONS
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-start">
            <div className="lg:col-span-7 space-y-4">
              <section className="space-y-3.5">
                <AnimatePresence initial={false}>
                  {cart.map((item) => (
                    <CartItemCard
                      key={item.productId}
                      item={item}
                      onRemove={(removed) => {
                        removeFromCart(removed.productId);
                        showToast(`${removed.title} removed from bag`);
                      }}
                      onChangeQty={updateCartQty}
                    />
                  ))}
                </AnimatePresence>
              </section>

              <section className="rounded-lg border border-[#4d4635]/60 bg-[#1c1b1b]/75 p-4 backdrop-blur-md space-y-2">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setPromoError(null);
                    const res = applyPromoCode(promoInput);
                    if (!res.ok) {
                      setPromoError(res.error ?? "Invalid code");
                    }
                  }}
                  className="flex items-center gap-2"
                >
                  <Input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Promo code (try ROYAL10)"
                    aria-label="Promo code"
                    className="py-2.5 bg-[#0e0e0e]"
                  />
                  {promoCode ? (
                    <button
                      type="button"
                      onClick={() => {
                        clearPromoCode();
                        setPromoInput("");
                      }}
                      className="shrink-0 rounded-lg border border-[#4d4635] px-4 py-2.5 text-[12px] font-semibold tracking-wider uppercase text-[#d0c5af] hover:border-[#f2ca50] hover:text-[#f2ca50] cursor-pointer"
                    >
                      CLEAR
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="shrink-0 rounded-lg bg-[#d4af37] px-4 py-2.5 text-[12px] font-semibold tracking-wider uppercase text-[#131313] hover:bg-[#f2ca50] active:scale-95 transition-all cursor-pointer"
                    >
                      APPLY
                    </button>
                  )}
                </form>
                {promoError && (
                  <p className="text-[12px] text-[#ffb4ab]">{promoError}</p>
                )}
                {promoCode && (
                  <p className="text-[12px] text-[#f2ca50]">
                    Code &ldquo;{promoCode}&rdquo; active
                    {promoDiscountRate > 0
                      ? " — 10% Royal privilege discount applied"
                      : " — complimentary priority packaging unlocked"}
                  </p>
                )}
              </section>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
              <OrderSummaryCard
                cart={cart}
                cartSubtotal={cartSubtotal}
                promoCode={promoCode}
                discountAmount={discountAmount}
                finalTotal={finalTotal}
              />

              <AnimatePresence>
                {shippingStepVisible && (
                  <motion.section
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="space-y-4 rounded-lg border border-[#d4af37]/40 bg-[#1c1b1b]/75 p-5 sm:p-6 backdrop-blur-md">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Truck className="h-5 w-5 text-[#d4af37]" />
                          <h2 className="font-serif text-[22px] leading-[28px] font-medium text-[#e5e2e1]">
                            Shipping Address
                          </h2>
                        </div>
                        {!editingAddress && (
                          <button
                            type="button"
                            onClick={() => setEditingAddress(true)}
                            className="text-[13px] font-semibold tracking-[0.08em] text-[#d4af37] hover:text-[#f2ca50] transition-colors cursor-pointer"
                          >
                            Edit
                          </button>
                        )}
                      </div>

                      {!editingAddress ? (
                        <div className="space-y-1 text-[14px] leading-[20px]">
                          <div className="flex items-center gap-2">
                            <p className="text-[16px] font-semibold text-[#e5e2e1]">
                              {profile.fullName || "Add Recipient Name"}
                            </p>
                            <span className="rounded-full border border-[#d4af37]/30 bg-[#d4af37]/15 px-2 py-0.5 text-[11px] font-medium text-[#d4af37]">
                              Default
                            </span>
                          </div>
                          <p className="text-[#d0c5af]">
                            {profile.shippingAddressLine ||
                              "Click Edit to enter your shipping address"}
                          </p>
                          {profile.shippingCityPin && (
                            <p className="text-[#d0c5af]">
                              {profile.shippingCityPin}
                            </p>
                          )}
                        </div>
                      ) : (
                        <form onSubmit={handleSaveAddress} className="space-y-3">
                          <div>
                            <label className="mb-1 block text-[11px] text-[#d0c5af]">
                              Full Name
                            </label>
                            <Input
                              value={addrName}
                              onChange={(e) => setAddrName(e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-[11px] text-[#d0c5af]">
                              Street Address
                            </label>
                            <Input
                              value={addrLine}
                              onChange={(e) => setAddrLine(e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-[11px] text-[#d0c5af]">
                              City, State &amp; PIN
                            </label>
                            <Input
                              value={addrCity}
                              onChange={(e) => setAddrCity(e.target.value)}
                            />
                          </div>
                          <div className="flex items-center gap-2 pt-1">
                            <button
                              type="submit"
                              className="flex-1 rounded-lg border border-[#d4af37]/50 bg-[#d4af37]/20 py-2 text-[13px] font-semibold text-[#d4af37] hover:bg-[#d4af37]/30 transition-all cursor-pointer"
                            >
                              Save Address
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingAddress(false)}
                              className="rounded-lg border border-[#4d4635]/60 px-4 py-2 text-[13px] text-[#d0c5af] hover:text-[#e5e2e1] transition-all cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      )}
                    </div>

                    <Link
                      to="/checkout"
                      className="block w-full rounded-lg bg-gradient-to-r from-[#f2ca50] to-[#d4af37] py-4 text-center text-[13px] font-semibold tracking-wider uppercase text-[#3c2f00] shadow-lg active:scale-95 transition-all duration-200"
                    >
                      PROCEED TO PAYMENT
                    </Link>
                  </motion.section>
                )}
              </AnimatePresence>

              <section className="space-y-4 pt-1">
                {!shippingStepVisible && (
                  <button
                    type="button"
                    onClick={handleOpenShippingStep}
                    className="w-full rounded-lg bg-gradient-to-r from-[#f2ca50] to-[#d4af37] py-4 text-[13px] font-semibold tracking-wider uppercase text-[#3c2f00] shadow-lg hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer"
                  >
                    PROCEED TO CHECKOUT
                  </button>
                )}

                <div className="text-center">
                  <Link
                    to="/"
                    className="inline-block text-[14px] text-[#d0c5af] underline underline-offset-4 hover:text-[#f2ca50] transition-colors duration-200"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </section>
            </div>
          </div>
        )}
      </main>

      <AppFooter />
    </div>
  );
}
