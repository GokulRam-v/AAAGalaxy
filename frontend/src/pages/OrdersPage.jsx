import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { useStore } from "@/context/store-context";
import { formatINR } from "@/lib/data";
import { cn } from "@/lib/utils";

const STATUS_PILLS = ["Processed", "Delivered", "Canceled"];
const TRACKING_STEPS = ["Order Placed", "Processed", "Shipped", "Delivered"];

export default function OrdersPage() {
  const { hydrated, isAuthenticated, orders } = useStore();
  const [selectedTrackingTab, setSelectedTrackingTab] = useState("Processed");

  const activeOrder = orders[0];
  const pastOrders = orders.slice(1);

  return (
    <div className="relative min-h-screen bg-[#131313] text-[#e5e2e1] overflow-x-clip flex flex-col">
      <div className="pointer-events-none fixed left-1/2 top-0 h-64 w-80 -translate-x-1/2 rounded-full bg-[#d4af37]/10 blur-3xl" />

      <AppHeader variant="storefront" showSearch={false} bagIconStyle="bag" />

      <main className="relative z-10 mx-auto flex-1 w-full max-w-2xl lg:max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 pb-16 space-y-6">
        <section className="space-y-1">
          <p className="text-[11px] font-medium tracking-widest uppercase text-[#f2ca50]">
            YOUR ATELIER ARCHIVE
          </p>
          <h1 className="font-serif text-[28px] sm:text-[34px] leading-[36px] sm:leading-[42px] font-medium text-[#e5e2e1]">
            Order History
          </h1>
        </section>

        {hydrated && !isAuthenticated && (
          <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#d4af37]/35 bg-[#1c1b1b] p-4">
            <div>
              <p className="text-[12px] font-semibold text-[#f2ca50]">
                Sign in to sync your personal orders
              </p>
              <p className="text-[11px] text-[#d0c5af]">
                Access live tracking &amp; loyalty stamps across devices.
              </p>
            </div>
            <Link
              to="/login?next=/orders"
              className="shrink-0 self-start sm:self-auto rounded-lg bg-[#d4af37] px-3 py-1.5 text-[11px] font-semibold uppercase text-[#131313] hover:bg-[#f2ca50]"
            >
              Sign In
            </Link>
          </section>
        )}

        {hydrated && orders.length === 0 && (
          <section className="rounded-2xl border border-[#4d4635]/50 bg-[#1c1b1b] p-8 text-center space-y-3">
            <h2 className="font-serif text-[22px] text-[#e5e2e1]">
              {isAuthenticated ? "No orders placed yet" : "No orders to display"}
            </h2>
            <p className="text-[13px] text-[#d0c5af]">
              {isAuthenticated
                ? "Your handcrafted jewelry and resin orders will appear here once placed."
                : "Sign in to view your saved order history and earn Royal Loyalty stamps."}
            </p>
            <Link
              to="/collections"
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c176] px-6 py-2.5 text-[12px] font-semibold tracking-widest uppercase text-[#241a00] hover:brightness-110 transition-all"
            >
              EXPLORE COLLECTIONS
            </Link>
          </section>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-start">
          {activeOrder && (
            <motion.section
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              aria-label="Current Order"
              className="lg:col-span-5"
            >
              <article className="relative space-y-4 rounded-xl border border-[#d4af37]/40 bg-[#1c1b1b]/90 p-4 sm:p-5 shadow-lg shadow-black/40 backdrop-blur-md">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <span className="text-[16px] font-semibold text-[#e5e2e1]">
                      {activeOrder.id}
                    </span>
                    <p className="flex items-center gap-1.5 text-[12px] text-[#d0c5af]">
                      <Calendar className="h-3.5 w-3.5 text-[#f2ca50]" />
                      <span>Date: {activeOrder.dateLabel}</span>
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#d4af37] px-2.5 py-1 text-[11px] font-semibold text-[#241a00]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#241a00] animate-pulse" />
                    {activeOrder.status}
                  </span>
                </div>

                {activeOrder.stampEarned && (
                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#d4af37]/30 bg-[#5d4200]/40 px-3 py-1.5 text-[11px] font-medium text-[#f2ca50]">
                    <BadgeCheck className="h-4 w-4" />
                    <span>+1 Loyalty Stamp Earned</span>
                  </div>
                )}

                <div className="h-px w-full bg-[#4d4635]/40" />

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium uppercase text-[#d0c5af]">
                      ITEMS
                    </span>
                    <span className="text-[11px] font-medium text-[#f2ca50]">
                      {activeOrder.itemsCount}{" "}
                      {activeOrder.itemsCount === 1 ? "item" : "items"}
                    </span>
                  </div>
                  <p className="text-[14px] leading-relaxed text-[#e5e2e1]">
                    {activeOrder.itemsSummary}
                  </p>
                </div>

                <div className="space-y-3 rounded-lg border border-[#4d4635]/40 bg-[#131313]/60 p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-medium tracking-wider uppercase text-[#d0c5af]">
                      Tracking
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {STATUS_PILLS.map((pill) => (
                        <button
                          key={pill}
                          type="button"
                          onClick={() => setSelectedTrackingTab(pill)}
                          className={cn(
                            "rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide transition-colors cursor-pointer",
                            selectedTrackingTab === pill
                              ? "bg-[#d4af37] text-[#131313]"
                              : "border border-[#4d4635]/60 bg-[#201f1f] text-[#d0c5af]"
                          )}
                        >
                          {pill}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-1 text-center">
                    {TRACKING_STEPS.map((step, idx) => {
                      const stepDone =
                        selectedTrackingTab === "Delivered"
                          ? true
                          : selectedTrackingTab === "Canceled"
                            ? idx === 0
                            : idx <= 1;
                      return (
                        <div key={step} className="flex flex-col items-center gap-1">
                          <div
                            className={cn(
                              "h-2 w-2 rounded-full",
                              stepDone ? "bg-[#f2ca50]" : "bg-[#4d4635]"
                            )}
                          />
                          <span
                            className={cn(
                              "text-[10px]",
                              stepDone ? "text-[#e5e2e1]" : "text-[#99907c]"
                            )}
                          >
                            {step}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-center text-[11px] text-[#99907c]">
                    Est. 3–5 Business Days
                  </p>
                </div>

                <div className="flex flex-col gap-3 pt-1">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[12px] text-[#d0c5af]">Total Paid</span>
                    <span className="text-[18px] font-semibold text-[#e5e2e1]">
                      {formatINR(activeOrder.totalPaid)}
                    </span>
                  </div>
                  <Link
                    to={`/order-review?orderId=${encodeURIComponent(activeOrder.id)}`}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c176] px-4 py-3 text-[13px] font-semibold tracking-wider uppercase text-[#241a00] hover:brightness-110 active:scale-[0.98] transition-all duration-200"
                  >
                    <span>VIEW ORDER DETAILS</span>
                    <ArrowRight className="h-[18px] w-[18px]" />
                  </Link>
                </div>
              </article>
            </motion.section>
          )}

          <section aria-label="Past Orders" className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[13px] font-semibold tracking-wider uppercase text-[#d0c5af]">
                PAST ORDERS
              </h2>
              <span className="text-[12px] text-[#99907c]">
                {pastOrders.length} completed
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
              {pastOrders.map((order) => (
                <article
                  key={order.id}
                  className="space-y-2.5 rounded-xl border border-[#4d4635]/40 bg-[#1c1b1b]/80 p-4 backdrop-blur-md transition-colors duration-200 hover:border-[#d4af37]/50"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-0.5">
                      <span className="text-[16px] font-semibold text-[#e5e2e1]">
                        {order.id}
                      </span>
                      <p className="text-[12px] text-[#d0c5af]">
                        {order.dateLabel} • {order.itemsCount}{" "}
                        {order.itemsCount === 1 ? "item" : "items"}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#4d4635]/50 bg-[#2a2a2a] px-2.5 py-1 text-[11px] font-medium text-[#d0c5af]">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#f2ca50]" />
                      {order.status}
                    </span>
                  </div>

                  <p className="truncate text-[14px] text-[#d0c5af]">
                    {order.itemsSummary}
                  </p>

                  <div className="h-px w-full bg-[#4d4635]/30" />

                  <div className="flex items-center justify-between pt-1">
                    <div>
                      <span className="block text-[12px] text-[#99907c]">
                        Total Paid
                      </span>
                      <span className="text-[16px] font-semibold text-[#e5e2e1]">
                        {formatINR(order.totalPaid)}
                      </span>
                    </div>
                    <Link
                      to={`/order-review?orderId=${encodeURIComponent(order.id)}`}
                      className="flex items-center gap-1 rounded-lg border border-[#d4af37]/40 px-4 py-2 text-[11px] font-medium uppercase text-[#f2ca50] hover:bg-[#d4af37]/10 active:scale-95 transition-all duration-200"
                    >
                      <span>DETAILS</span>
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#4d4635]/50 bg-[#1c1b1b] p-4 sm:p-5">
          <div>
            <p className="text-[13px] font-semibold text-[#e5e2e1]">
              Need assistance with delivery, resizing, or a custom request?
            </p>
            <p className="text-[12px] text-[#d0c5af]">
              Our boutique concierge is available by call, email, or Instagram DM.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/support"
              className="rounded-lg border border-[#d4af37]/40 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#f2ca50] hover:bg-[#d4af37]/10 transition-colors"
            >
              Help &amp; Support
            </Link>
            <Link
              to="/contact"
              className="rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c176] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-wider text-[#241a00] hover:brightness-110 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </main>

      <AppFooter />
    </div>
  );
}
