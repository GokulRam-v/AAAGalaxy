import React from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { PAYMENT_OPTIONS } from "@/lib/data";
import { cn } from "@/lib/utils";

/**
 * Modal dialog allowing users to choose a payment option at checkout.
 */
export function PaymentDialog({
  open,
  onOpenChange,
  paymentMethod,
  onSelect,
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="space-y-4">
        <DialogTitle>Select Payment Method</DialogTitle>
        <div className="space-y-2.5">
          {PAYMENT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-all cursor-pointer",
                opt.id === paymentMethod
                  ? "border-[#f2ca50] bg-[#d4af37]/15"
                  : "border-[#4d4635]/60 bg-[#1c1b1b] hover:border-[#f2ca50]/50"
              )}
            >
              <span className="flex h-8 w-11 shrink-0 items-center justify-center rounded border border-[#4d4635]/60 bg-[#131313] text-[11px] font-bold text-[#f2ca50]">
                {opt.badge}
              </span>
              <div>
                <p className="text-[14px] font-medium text-[#e5e2e1]">
                  {opt.label}
                </p>
                <p className="text-[12px] text-[#99907c]">{opt.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
