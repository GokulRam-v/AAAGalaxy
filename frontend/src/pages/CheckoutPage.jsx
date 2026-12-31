import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Loader2, Lock, MapPin, ShieldCheck } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AddressDialog } from "@/components/checkout/address-dialog";
import { CheckoutStepper } from "@/components/checkout/checkout-stepper";
import { PaymentDialog } from "@/components/checkout/payment-dialog";
import { useStore } from "@/context/store-context";
import { formatINR, PAYMENT_OPTIONS } from "@/lib/data";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isBuyNow = searchParams.get("mode") === "buy-now";

  const {
    hydrated,
    isAuthenticated,
    cart,
    buyNowItem,
    promoCode,
    promoDiscountRate,
    profile,
    paymentMethod,
    setPaymentMethod,
    updateProfile,
    completeOrder,
    showToast,
  } = useStore();

  const checkoutItems = isBuyNow && buyNowItem ? [buyNowItem] : cart;

  const itemsCount = checkoutItems.reduce((sum, i) => sum + i.quantity, 0);
  const subtotalAmount = checkoutItems.reduce(
    (sum, i) => sum + i.price * i.quantity,
    0
  );
  const discountAmount = Math.round(subtotalAmount * promoDiscountRate);
  const totalAmount = Math.max(0, subtotalAmount - discountAmount);

  const [processing, setProcessing] = useState(false);
  const [checkoutError, setCheckoutError] = useState(null);
  const [addressDialogOpen, setAddressDialogOpen] = useState(false);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);

  const [editName, setEditName] = useState(profile.fullName);
  const [editLine, setEditLine] = useState(profile.shippingAddressLine);
  const [editCity, setEditCity] = useState(profile.shippingCityPin);

  const activePaymentOption =
    PAYMENT_OPTIONS.find((p) => p.id === paymentMethod) ?? PAYMENT_OPTIONS[0];

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    await updateProfile({
      fullName: editName.trim() || profile.fullName,
      shippingAddressLine: editLine.trim() || profile.shippingAddressLine,
      shippingCityPin: editCity.trim() || profile.shippingCityPin,
    });
    setAddressDialogOpen(false);
    showToast("Shipping address updated");
  };

  const handlePayment = async () => {
    setCheckoutError(null);
    if (!isAuthenticated) {
      const msg =
        "Please sign in first to place your order and earn loyalty stamps.";
      setCheckoutError(msg);
      showToast(msg);
      navigate("/login?next=/checkout");
      return;
    }

    setProcessing(true);
    try {
      const res = await completeOrder(isBuyNow && Boolean(buyNowItem));
      if (!res.ok || !res.order) {
        if (res.authRequired) {
          navigate("/login?next=/checkout");
          return;
        }
        setCheckoutError(res.error ?? "Unable to complete checkout.");
        return;
      }

      showToast("Order placed successfully • +1 Loyalty Stamp earned");
      navigate(`/order-review?orderId=${encodeURIComponent(res.order.id)}`);
    } finally {
      setProcessing(false);
    }
  };

  if (hydrated && checkoutItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
        <AppHeader variant="task" taskTitle="Checkout" />
        <main className="mx-auto flex-1 w-full max-w-md px-5 py-16 flex items-center justify-center">
          <div className="w-full rounded-xl border border-[#4d4635]/60 bg-[#1c1b1b] p-8 text-center space-y-4">
            <h2 className="font-serif text-[24px] text-[#e5e2e1]">
              Your bag is empty
            </h2>
            <p className="text-[13px] text-[#d0c5af]">
              Add handcrafted pieces to your bag before checking out.
            </p>
            <Link
              to="/collections"
              className="inline-flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#f2ca50] to-[#d4af37] py-3 text-[13px] font-semibold tracking-wider uppercase text-[#241a00]"
            >
              EXPLORE COLLECTIONS
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
      <AppHeader variant="task" taskTitle="Checkout" />

      <main className="mx-auto flex-1 w-full max-w-lg lg:max-w-5xl px-4 sm:px-6 lg:px-8 pb-16 flex flex-col gap-6 pt-4">
        <CheckoutStepper activeStep="payment" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-start">
          <div className="lg:col-span-7 flex flex-col gap-5">
            {!isAuthenticated && (
              <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-[#d4af37]/35 bg-[#1c1b1b] p-3.5 sm:p-4">
                <div>
                  <p className="text-[12px] font-semibold text-[#f2ca50]">
                    Have an AAA Galaxy account?
                  </p>
                  <p className="text-[11px] text-[#d0c5af]">
                    Sign in to auto-fill address &amp; track +1 Loyalty Stamp.
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    to="/login?next=/checkout"
                    className="rounded-lg border border-[#d4af37]/40 px-2.5 py-1.5 text-[11px] font-semibold uppercase text-[#f2ca50] hover:bg-[#d4af37]/10"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup?next=/checkout"
                    className="rounded-lg bg-[#d4af37] px-2.5 py-1.5 text-[11px] font-semibold uppercase text-[#131313]"
                  >
                    Sign Up
                  </Link>
                </div>
              </section>
            )}

            <section className="rounded-lg border border-[#4d4635]/50 bg-[#1c1b1b] p-4 sm:p-5 transition-colors duration-200 hover:border-[#f2ca50]/40">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-[16px] leading-[22px] font-semibold text-[#e5e2e1]">
                  Shipping Address
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setEditName(profile.fullName);
                    setEditLine(profile.shippingAddressLine);
                    setEditCity(profile.shippingCityPin);
                    setAddressDialogOpen(true);
                  }}
                  className="text-[13px] font-semibold tracking-[0.08em] text-[#f2ca50] hover:text-[#ffe088] active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  Change
                </button>
              </div>
              <div className="mb-4 h-[1px] w-full bg-[#4d4635]/30" />
              <div className="flex items-start gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#4d4635]/40 bg-[#201f1f] text-[#f2ca50]">
                  <MapPin className="h-[18px] w-[18px]" strokeWidth={1.75} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <p className="text-[14px] font-medium text-[#e5e2e1]">
                    {profile.fullName || "Add Recipient Name"}
                  </p>
                  <p className="text-[12px] leading-[18px] text-[#d0c5af]">
                    {profile.shippingAddressLine ||
                      "Click Change to enter your street address"}
                  </p>
                  {profile.shippingCityPin && (
                    <p className="text-[12px] leading-[18px] text-[#d0c5af]">
                      {profile.shippingCityPin}
                    </p>
                  )}
                </div>
              </div>
            </section>

            <section className="rounded-lg border border-[#4d4635]/50 bg-[#1c1b1b] p-4 sm:p-5 transition-colors duration-200 hover:border-[#f2ca50]/40">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-[16px] leading-[22px] font-semibold text-[#e5e2e1]">
                  Payment Method
                </h2>
                <button
                  type="button"
                  onClick={() => setPaymentDialogOpen(true)}
                  className="text-[13px] font-semibold tracking-[0.08em] text-[#f2ca50] hover:text-[#ffe088] active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  Change
                </button>
              </div>
              <div className="mb-4 h-[1px] w-full bg-[#4d4635]/30" />
              <div className="flex items-center gap-4">
                <div className="flex h-8 w-11 shrink-0 items-center justify-center rounded border border-[#4d4635]/50 bg-[#201f1f]">
                  <span className="text-[11px] font-bold tracking-wider text-[#f2ca50]">
                    {activePaymentOption.badge}
                  </span>
                </div>
                <div className="flex flex-col">
                  <p className="text-[14px] font-medium tracking-wide text-[#e5e2e1]">
                    {activePaymentOption.label}
                  </p>
                  <p className="text-[12px] text-[#99907c]">
                    {activePaymentOption.desc}
                  </p>
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24 flex flex-col gap-5">
            <section className="rounded-lg border border-[#4d4635]/50 bg-[#1c1b1b] p-5">
              <h2 className="mb-2 text-[16px] leading-[22px] font-semibold text-[#e5e2e1]">
                Order Summary
              </h2>
              <div className="mb-4 h-[1px] w-full bg-[#4d4635]/30" />
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-[14px]">
                  <span className="text-[#d0c5af]">Items ({itemsCount})</span>
                  <span className="text-[#e5e2e1]">
                    {formatINR(subtotalAmount)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex items-center justify-between text-[14px]">
                    <span className="text-[#f2ca50]">Promo ({promoCode})</span>
                    <span className="text-[#f2ca50]">
                      −{formatINR(discountAmount)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between text-[14px]">
                  <span className="text-[#d0c5af]">Shipping</span>
                  <span className="text-[#f2ca50]">Free</span>
                </div>
              </div>
              <div className="my-4 h-[1px] w-full bg-[#4d4635]/40" />
              <div className="flex items-center justify-between">
                <span className="text-[16px] font-semibold text-[#e5e2e1]">
                  Total
                </span>
                <span className="text-[18px] font-semibold text-[#e5e2e1]">
                  {formatINR(totalAmount)}
                </span>
              </div>
            </section>

            <section className="flex flex-col gap-4">
              {checkoutError && (
                <div
                  role="alert"
                  className="rounded-lg border border-[#ffb4ab]/40 bg-[#93000a]/25 px-3.5 py-2.5 text-[12px] leading-[18px] text-[#ffb4ab]"
                >
                  {checkoutError}
                </div>
              )}

              <button
                type="button"
                disabled={processing}
                onClick={handlePayment}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f2ca50] via-[#d4af37] to-[#c9a45c] px-6 py-3.5 text-[13px] font-semibold tracking-[0.08em] uppercase text-[#241a00] shadow-[0_8px_28px_-6px_rgba(212,175,55,0.28)] hover:brightness-110 active:scale-[0.98] transition-all duration-200 disabled:opacity-75 cursor-pointer"
              >
                {processing ? (
                  <>
                    <Loader2 className="h-[18px] w-[18px] animate-spin" />
                    <span>PROCESSING...</span>
                  </>
                ) : (
                  <>
                    <Lock className="h-[18px] w-[18px]" strokeWidth={2} />
                    <span>PAY {formatINR(totalAmount)}</span>
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[#99907c]">
                <ShieldCheck className="h-4 w-4 text-[#f2ca50]/80" />
                <span className="text-[12px]">
                  Secure &amp; Encrypted Checkout
                </span>
              </div>

              <div className="flex justify-center">
                <Link
                  to="/cart"
                  className="text-[12px] text-[#d0c5af] hover:text-[#f2ca50] hover:underline transition-colors duration-200"
                >
                  Back to Cart
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      <AddressDialog
        open={addressDialogOpen}
        onOpenChange={setAddressDialogOpen}
        editName={editName}
        setEditName={setEditName}
        editLine={editLine}
        setEditLine={setEditLine}
        editCity={editCity}
        setEditCity={setEditCity}
        onSubmit={handleSaveAddress}
      />

      <PaymentDialog
        open={paymentDialogOpen}
        onOpenChange={setPaymentDialogOpen}
        paymentMethod={paymentMethod}
        onSelect={(opt) => {
          setPaymentMethod(opt.id);
          setPaymentDialogOpen(false);
          showToast(`Payment method set to ${opt.badge}`);
        }}
      />
    </div>
  );
}
