import React from "react";
import { cn } from "@/lib/utils";

/**
 * Redeemable rewards list showing points cost, progress deficit, and Redeem button.
 */
export function RewardsList({ rewards, points, redeemingId, onRedeem }) {
  const availableCount = rewards.filter((r) => !r.claimed).length;

  return (
    <section className="lg:col-span-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-[22px] leading-[28px] font-medium text-[#e5e2e1]">
          Redeemable Rewards
        </h3>
        <span className="text-[12px] leading-[18px] text-[#f2ca50]">
          {availableCount} Available
        </span>
      </div>

      <div className="space-y-2.5">
        {rewards.map((reward) => {
          const deficit = Math.max(0, reward.pointsCost - points);
          const canRedeem = !reward.claimed && deficit === 0;

          return (
            <div
              key={reward.id}
              className="flex items-center justify-between gap-4 rounded-lg border border-[#4d4635]/70 bg-[#201f1f] p-4 transition-colors hover:border-[#f2ca50]/50"
            >
              <div className="space-y-1 min-w-0">
                <p className="text-[16px] leading-[22px] font-semibold text-[#e5e2e1]">
                  {reward.title}
                </p>
                <p
                  className={cn(
                    "text-[12px] leading-[18px]",
                    canRedeem || reward.claimed
                      ? "text-[#f2ca50]"
                      : "text-[#99907c]"
                  )}
                >
                  {reward.pointsCost.toLocaleString("en-IN")} pts
                  {!reward.claimed && deficit > 0
                    ? ` • Need ${deficit.toLocaleString("en-IN")} more`
                    : ""}
                </p>
              </div>

              {reward.claimed ? (
                <button
                  type="button"
                  disabled
                  className="shrink-0 rounded-lg border border-[#f2ca50]/40 bg-[#353534] px-4 py-2 text-[13px] leading-[16px] font-semibold tracking-[0.08em] text-[#f2ca50]"
                >
                  Claimed
                </button>
              ) : canRedeem ? (
                <button
                  type="button"
                  disabled={redeemingId === reward.id}
                  onClick={() => onRedeem(reward.id)}
                  className="shrink-0 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#f2ca50] px-4 py-2 text-[13px] leading-[16px] font-semibold tracking-[0.08em] text-[#3c2f00] hover:brightness-110 active:scale-95 disabled:opacity-70 transition-all duration-200 cursor-pointer"
                >
                  {redeemingId === reward.id ? "Claiming..." : "Redeem"}
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  className="shrink-0 cursor-not-allowed rounded-lg border border-[#4d4635] bg-[#353534] px-4 py-2 text-[13px] leading-[16px] font-semibold tracking-[0.08em] text-[#99907c]"
                >
                  Redeem
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
