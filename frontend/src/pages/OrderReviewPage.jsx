import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BadgeCheck,
  CheckCircle2,
  CreditCard,
  Loader2,
  MapPin,
} from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { CheckoutStepper } from "@/components/checkout/checkout-stepper";
import { useStore } from "@/context/store-context";
import { formatINR } from "@/lib/data";

export default function OrderReviewPage() {
  const [searchParams] = useSearchParams();
  const orderIdParam = searchParams.get("orderId");
  const { hydrated, orders, lastOrderId, profile } = useStore();

  const order =
    orders.find((o) => o.id === (orderIdParam ?? lastOrderId)) ?? orders[0];

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-[#f2ca50]" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
        <AppHeader variant="task" taskTitle="Order Review" />
        <main className="mx-auto flex-1 w-full max-w-md px-5 py-16 flex items-center justify-center">
          <div className="w-full rounded-xl border border-[#4d4635]/60 bg-[#1c1b1b] p-8 text-center space-y-4">
            <h2 className="font-serif text-[24px] text-[#e5e2e1]">
              No orders found yet
            </h2>
            <p className="text-[13px] text-[#d0c5af]">
              Explore our curated jewelry and resin art collections to place your first order.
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

  const isDelivered = order.status === "Delivered";

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
      <AppHeader variant="task" taskTitle="Order Review" />

      <main className="mx-auto flex-1 w-full max-w-lg lg:max-w-5xl px-4 sm:px-6 lg:px-8 pb-16 flex flex-col gap-6 pt-4">
        <CheckoutStepper activeStep="review" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-start">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <motion.section
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="relative flex flex-col items-center gap-2 overflow-hidden rounded-xl border border-[#d4af37]/25 bg-[#1c1b1b] p-6 text-center"
            >
              <div className="mb-1 flex h-16 w-16 items-center justify-center rounded-full border border-[#d4af37]/50 bg-[#d4af37]/15 shadow-[0_0_32px_rgba(212,175,55,0.28),inset_0_0_18px_rgba(212,175,55,0.14)]">
                <CheckCircle2 className="h-9 w-9 text-[#d4af37]" strokeWidth={2} />
              </div>
              <h2 className="font-serif text-[26px] sm:text-[28px] leading-[34px] sm:leading-[36px] font-medium text-[#e5e2e1]">
                {isDelivered ? "Order Delivered" : "Payment Successful"}
              </h2>
              <p className="max-w-xs text-[14px] leading-[20px] text-[#d0c5af]">
                {isDelivered
                  ? `Delivered to ${order.shippingName} on ${order.dateLabel}.`
                  : `Thank you for your order, ${profile.displayName}. Your handcrafted pieces are being prepared.`}
              </p>

              <div className="mt-2 flex w-full flex-col items-center gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#d4af37]/30 bg-[#201f1f] px-3.5 py-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#d4af37]" />
                  <span className="text-[13px] font-semibold tracking-[0.08em] text-[#f2ca50]">
                    Order {order.id}
                  </span>
                </div>
                <p className="text-[12px] text-[#d0c5af]">
                  Estimated Delivery:{" "}
                  <span className="font-medium text-[#e5e2e1]">
                    3–5 Business Days
                  </span>
                </p>
              </div>
            </motion.section>

            <section className="flex flex-col gap-2.5">
              <Link
                to="/"
                className="w-full rounded-lg bg-gradient-to-r from-[#f2ca50] to-[#d4af37] px-6 py-3.5 text-center text-[13px] font-semibold tracking-[0.08em] uppercase text-[#3c2f00] shadow-lg active:scale-95 transition-transform duration-200"
              >
                CONTINUE SHOPPING
              </Link>
              <Link
                to="/loyalty"
                className="w-full rounded-lg border border-[#d4af37]/40 bg-[#1c1b1b] px-6 py-3.5 text-center text-[13px] font-semibold tracking-[0.08em] uppercase text-[#f2ca50] hover:border-[#d4af37] active:scale-95 transition-all duration-200"
              >
                VIEW LOYALTY STAMPS
              </Link>
              <Link
                to="/orders"
                className="pt-1 text-center text-[12px] text-[#d0c5af] hover:text-[#f2ca50] transition-colors"
              >
                View All Orders
              </Link>
            </section>
          </div>

          <section className="lg:col-span-7 flex flex-col gap-4">
            <div className="flex items-start gap-4 rounded-lg border border-[#4d4635]/40 bg-[#1c1b1b] p-4 sm:p-5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#d4af37]/20 bg-[#201f1f]">
                <MapPin className="h-5 w-5 text-[#d4af37]" strokeWidth={1.75} />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#d0c5af]">
                  SHIPPING ADDRESS
                </span>
                <p className="text-[16px] font-semibold text-[#e5e2e1]">
                  {order.shippingName}
                </p>
                <p className="text-[14px] text-[#d0c5af]">
                  {order.shippingAddress}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-lg border border-[#4d4635]/40 bg-[#1c1b1b] p-4 sm:p-5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#d4af37]/20 bg-[#201f1f]">
                <CreditCard
                  className="h-5 w-5 text-[#d4af37]"
                  strokeWidth={1.75}
                />
              </div>
              <div className="flex flex-1 flex-col gap-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#d0c5af]">
                    PAYMENT METHOD
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#d4af37]">
                    <BadgeCheck className="h-3.5 w-3.5" />
                    Verified
                  </span>
                </div>
                <p className="text-[14px] text-[#e5e2e1]">
                  Paid via {order.paymentMethod}
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-2 rounded-lg border border-[#4d4635]/40 bg-[#1c1b1b] p-4 sm:p-5">
              <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#d0c5af]">
                ORDER SUMMARY
              </span>
              <p className="text-[13px] leading-[18px] text-[#e5e2e1]">
                {order.itemsSummary}
              </p>
              <div className="flex items-center justify-between text-[14px] text-[#d0c5af]">
                <span>Items ({order.itemsCount})</span>
                <span className="text-[#e5e2e1]">
                  {formatINR(order.totalPaid)}
                </span>
              </div>
              <div className="flex items-center justify-between text-[14px] text-[#d0c5af]">
                <span>Shipping</span>
                <span className="font-medium text-[#d4af37]">Free</span>
              </div>
              <div className="my-1 border-t border-[#4d4635]/30" />
              <div className="flex items-center justify-between">
                <span className="text-[16px] font-semibold text-[#e5e2e1]">
                  Total Paid
                </span>
                <span className="text-[18px] font-semibold text-[#f2ca50]">
                  {formatINR(order.totalPaid)}
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
