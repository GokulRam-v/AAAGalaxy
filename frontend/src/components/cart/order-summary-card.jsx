import React from "react";
import { formatINR } from "@/lib/data";

/**
 * Itemized order subtotal, promo discount, shipping, and final payable summary card.
 */
export function OrderSummaryCard({
  cart,
  cartSubtotal,
  promoCode,
  discountAmount,
  finalTotal,
}) {
  return (
    <section className="space-y-4 rounded-lg border border-[#4d4635]/60 bg-[#1c1b1b]/75 p-5 sm:p-6 backdrop-blur-md">
      <h2 className="font-serif text-[22px] leading-[28px] font-medium text-[#e5e2e1]">
        Order Summary
      </h2>
      <div className="space-y-2 text-[14px] leading-[20px]">
        {cart.map((item) => (
          <div
            key={`summary-${item.productId}`}
            className="flex items-center justify-between gap-2 text-[#d0c5af]"
          >
            <span className="truncate">
              {item.title} (Qty: {item.quantity})
            </span>
            <span className="shrink-0 text-[#e5e2e1]">
              {formatINR(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="space-y-2 border-t border-[#4d4635]/50 pt-4 text-[14px] leading-[20px]">
        <div className="flex items-center justify-between text-[#d0c5af]">
          <span>Subtotal</span>
          <span className="text-[#e5e2e1]">{formatINR(cartSubtotal)}</span>
        </div>
        {discountAmount > 0 && (
          <div className="flex items-center justify-between text-[#f2ca50]">
            <span>Promo ({promoCode})</span>
            <span>−{formatINR(discountAmount)}</span>
          </div>
        )}
        <div className="flex items-center justify-between text-[#d0c5af]">
          <span>Shipping</span>
          <span className="text-[#f2ca50]">Complimentary</span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[#4d4635]/50 pt-4">
        <span className="text-[16px] leading-[22px] font-semibold text-[#e5e2e1]">
          Total to Pay
        </span>
        <span className="font-serif text-[22px] leading-[28px] font-medium text-[#d4af37]">
          {formatINR(finalTotal)}
        </span>
      </div>
    </section>
  );
}
