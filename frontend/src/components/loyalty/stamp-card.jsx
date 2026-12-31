import React from "react";
import { motion } from "framer-motion";
import { QrCode } from "lucide-react";

/**
 * 10-Stamp Royal Loyalty Card showing collected gold stamps and milestone progress.
 */
export function StampCard({ stamps, onOpenQr }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden rounded-xl border border-[#4d4635] bg-gradient-to-br from-[#2a2a2a] via-[#201f1f] to-[#0e0e0e] p-5 sm:p-6 shadow-lg space-y-4"
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#f2ca50]/10 blur-2xl" />

      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-serif text-[20px] sm:text-[22px] leading-[28px] font-medium tracking-widest text-[#f2ca50]">
            AAA GALAXY
          </p>
          <p className="mt-0.5 text-[12px] leading-[18px] tracking-[0.02em] text-[#d0c5af]">
            Collect 10 stamps to unlock a complimentary reward
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-[#f2ca50]/40 bg-[#5d4200]/60 px-2.5 sm:px-3 py-1 text-[10px] sm:text-[11px] leading-[14px] font-medium tracking-[0.06em] text-[#f2ca50]">
          10-STAMP REWARD CARD
        </span>
      </div>

      {/* 2x5 Stamp Grid */}
      <div className="grid grid-cols-5 gap-2 sm:gap-3 pt-1">
        {Array.from({ length: 10 }, (_, index) => {
          const slot = index + 1;
          const collected = slot <= stamps;
          const isFinalSlot = slot === 10;

          if (collected) {
            return (
              <motion.div
                key={slot}
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25, delay: index * 0.04 }}
                className="aspect-square overflow-hidden rounded-full border border-[#f2ca50] bg-gradient-to-br from-[#d4af37] to-[#f2ca50] shadow-lg"
              >
                <img
                  src="/images/loyalty-stamp.jpg"
                  alt={`Stamp ${slot}`}
                  className="h-full w-full rounded-full object-cover"
                />
              </motion.div>
            );
          }

          if (isFinalSlot) {
            return (
              <div
                key={slot}
                className="flex aspect-square items-center justify-center rounded-full border border-[#f2ca50] bg-[#5d4200]/60 p-1 text-center text-[#f2ca50]"
              >
                <span className="text-[10px] font-bold tracking-wider">FREE</span>
              </div>
            );
          }

          return (
            <div
              key={slot}
              className="flex aspect-square items-center justify-center rounded-full border border-[#4d4635] bg-[#0e0e0e] text-[13px] font-semibold tracking-[0.08em] text-[#d0c5af]"
            >
              {slot}
            </div>
          );
        })}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#4d4635]/60 pt-4">
        <span className="text-[12px] leading-[18px] text-[#d0c5af]">
          {stamps} of 10 stamps collected •{" "}
          {stamps >= 10
            ? "Complimentary reward unlocked!"
            : stamps >= 5
              ? "Free delivery unlocked!"
              : `${5 - stamps} more for free delivery`}
        </span>
        <button
          type="button"
          onClick={onOpenQr}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#f2ca50]/30 bg-[#353534]/80 px-3 py-1.5 text-[11px] leading-[14px] font-medium tracking-[0.06em] text-[#f2ca50] hover:bg-[#3a3939] active:scale-95 transition-all duration-200 cursor-pointer"
        >
          <QrCode className="h-4 w-4" strokeWidth={1.75} />
          <span>Show Member QR</span>
        </button>
      </div>
    </motion.div>
  );
}
