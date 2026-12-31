import React from "react";
import { Check } from "lucide-react";

/**
 * 3-step horizontal checkout progress bar (Shipping -> Payment -> Review).
 */
export function CheckoutStepper({ activeStep = "payment" }) {
  const isCompleted = activeStep === "review";

  return (
    <section
      aria-label="Checkout progress"
      className="mx-auto w-full max-w-xl px-2 pt-1 pb-2"
    >
      <div className="relative flex items-center justify-between">
        <div className="absolute left-4 right-4 top-2.5 h-[1px] bg-[#4d4635]/60" />
        <div
          className={`absolute left-4 top-2.5 h-[1px] bg-[#d4af37] ${
            isCompleted ? "right-4" : "right-1/2"
          }`}
        />

        {/* Step 1: Shipping */}
        <div className="relative z-10 flex flex-col items-center gap-2">
          {isCompleted ? (
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#d4af37]">
              <Check className="h-3 w-3 text-[#3c2f00]" strokeWidth={3} />
            </div>
          ) : (
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f2ca50]/25">
              <div className="h-2 w-2 rounded-full bg-[#f2ca50]" />
            </div>
          )}
          <span className="text-[11px] font-medium tracking-[0.06em] text-[#d0c5af]">
            Shipping
          </span>
        </div>

        {/* Step 2: Payment */}
        <div className="relative z-10 flex flex-col items-center gap-2">
          {isCompleted ? (
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#d4af37]">
              <Check className="h-3 w-3 text-[#3c2f00]" strokeWidth={3} />
            </div>
          ) : (
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f2ca50]/30 ring-4 ring-[#f2ca50]/10">
              <div className="h-2.5 w-2.5 rounded-full bg-[#f2ca50]" />
            </div>
          )}
          <span
            className={`text-[11px] tracking-[0.06em] ${
              isCompleted
                ? "font-medium text-[#d0c5af]"
                : "font-semibold text-[#f2ca50]"
            }`}
          >
            Payment
          </span>
        </div>

        {/* Step 3: Review */}
        <div className="relative z-10 flex flex-col items-center gap-2">
          {isCompleted ? (
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-[#f2ca50] shadow-[0_0_12px_rgba(212,175,55,0.75)] ring-4 ring-[#d4af37]/25">
              <Check className="h-3 w-3 text-[#3c2f00]" strokeWidth={3} />
            </div>
          ) : (
            <div className="flex h-5 w-5 items-center justify-center rounded-full border border-[#4d4635] bg-[#2a2a2a]">
              <div className="h-1.5 w-1.5 rounded-full bg-[#99907c]" />
            </div>
          )}
          <span
            className={`text-[11px] tracking-[0.06em] ${
              isCompleted
                ? "font-semibold text-[#f2ca50]"
                : "font-medium text-[#99907c]"
            }`}
          >
            Review
          </span>
        </div>
      </div>
    </section>
  );
}
