import React, { useState } from "react";
import { Link } from "react-router-dom";
import { QrCode, ShoppingBag } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { RewardsList } from "@/components/loyalty/rewards-list";
import { StampCard } from "@/components/loyalty/stamp-card";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { LuxuryFadeIn } from "@/components/motion/luxury-motion";
import { useStore } from "@/context/store-context";
import { cn } from "@/lib/utils";

export default function LoyaltyPage() {
  const {
    isAuthenticated,
    stamps,
    points,
    rewards,
    pointsHistory,
    profile,
    redeemReward,
  } = useStore();
  const [qrOpen, setQrOpen] = useState(false);
  const [redeemingId, setRedeemingId] = useState(null);

  const handleRedeem = async (rewardId) => {
    setRedeemingId(rewardId);
    try {
      await redeemReward(rewardId);
    } finally {
      setRedeemingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
      <AppHeader variant="storefront" showSearch={true} />

      <main className="mx-auto flex-1 w-full max-w-2xl lg:max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 pb-16 space-y-8">
        <LuxuryFadeIn className="space-y-1">
          <h2 className="font-serif text-[28px] sm:text-[34px] leading-[36px] sm:leading-[42px] font-medium tracking-[-0.01em] text-[#e5e2e1]">
            Loyalty &amp; Rewards
          </h2>
          <p className="text-[14px] leading-[20px] tracking-[0.01em] text-[#d0c5af]">
            Your {profile.tier} privileges •{" "}
            <span className="text-[#f2ca50] font-medium">
              {points.toLocaleString("en-IN")} pts
            </span>
          </p>
        </LuxuryFadeIn>

        {!isAuthenticated && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#d4af37]/40 bg-[#1c1b1b] p-4">
            <div>
              <p className="text-[13px] font-semibold text-[#f2ca50]">
                Sign in to save stamps &amp; redeem rewards
              </p>
              <p className="text-[12px] text-[#d0c5af]">
                Join Royal Club for +250 welcome points on sign up.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                to="/login?next=/loyalty"
                className="rounded-lg border border-[#d4af37]/40 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#f2ca50] hover:bg-[#d4af37]/10"
              >
                Sign In
              </Link>
              <Link
                to="/signup?next=/loyalty"
                className="rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c176] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#241a00]"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-start">
          <section className="lg:col-span-6 space-y-6">
            <StampCard stamps={stamps} onOpenQr={() => setQrOpen(true)} />

            <div className="space-y-4">
              <h3 className="font-serif text-[22px] leading-[28px] font-medium text-[#e5e2e1]">
                Recent Points History
              </h3>
              <div className="divide-y divide-[#4d4635]/40 rounded-xl border border-[#4d4635]/60 bg-[#1c1b1b]">
                {pointsHistory.length === 0 ? (
                  <div className="p-5 text-center text-[13px] text-[#99907c]">
                    {isAuthenticated
                      ? "Your points activity will appear here as you shop and redeem privileges."
                      : "Sign in to view your personal points ledger."}
                  </div>
                ) : (
                  pointsHistory.map((entry) => (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between gap-3 p-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2a2a2a] text-[#f2ca50]">
                          <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.75} />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-[14px] leading-[20px] text-[#e5e2e1]">
                            {entry.title}
                          </p>
                          <p className="text-[12px] leading-[18px] text-[#99907c]">
                            {entry.date}
                          </p>
                        </div>
                      </div>
                      <span
                        className={cn(
                          "text-[13px] leading-[16px] font-semibold tracking-[0.08em] shrink-0",
                          entry.points >= 0 ? "text-[#f2ca50]" : "text-[#e8c176]"
                        )}
                      >
                        {entry.points >= 0 ? `+${entry.points}` : entry.points} pts
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>

          <RewardsList
            rewards={rewards}
            points={points}
            redeemingId={redeemingId}
            onRedeem={handleRedeem}
          />
        </div>
      </main>

      <AppFooter />

      <Dialog open={qrOpen} onOpenChange={setQrOpen}>
        <DialogContent className="text-center space-y-4">
          <div className="flex items-center justify-between pr-8">
            <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#f2ca50]">
              ROYAL MEMBER PASS
            </span>
          </div>
          <DialogTitle className="sr-only">Royal Member Pass QR Code</DialogTitle>
          <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-lg bg-[#e5e2e1] p-4">
            <QrCode className="h-32 w-32 text-[#0e0e0e]" strokeWidth={1.5} />
          </div>
          <div>
            <p className="text-[16px] font-semibold text-[#e5e2e1]">
              {profile.fullName}
            </p>
            <p className="text-[12px] text-[#99907c]">{profile.memberId}</p>
          </div>
          <p className="text-[12px] leading-[18px] text-[#d0c5af]">
            Present this code at any AAA Galaxy boutique for instant concierge
            recognition.
          </p>
        </DialogContent>
      </Dialog>
    </div>
  );
}
