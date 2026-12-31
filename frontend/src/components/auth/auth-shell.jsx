import React from "react";
import { Award, ShieldCheck, Sparkles } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { LuxuryFadeIn } from "@/components/motion/luxury-motion";

/**
 * Shared dark-glassmorphic layout shell for Sign In, Sign Up, and Forgot Password.
 */
export function AuthShell({ eyebrow, title, subtitle, children }) {
  return (
    <div className="relative min-h-screen bg-[#131313] text-[#e5e2e1] overflow-x-clip flex flex-col">
      <div className="pointer-events-none fixed left-1/2 top-16 h-72 w-80 -translate-x-1/2 rounded-full bg-[#d4af37]/12 blur-3xl" />

      <AppHeader variant="storefront" showLogoEmblem={true} backHref="/" />

      <main className="relative z-10 mx-auto flex flex-1 w-full max-w-md sm:max-w-lg lg:max-w-5xl flex-col justify-center px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center">
          {/* Desktop Editorial Atelier Panel */}
          <aside className="hidden lg:flex lg:col-span-5 flex-col justify-between rounded-2xl border border-[#4d4635]/60 bg-gradient-to-br from-[#201f1f] via-[#1c1b1b] to-[#0e0e0e] p-8 shadow-2xl space-y-6">
            <div className="space-y-4">
              <div className="relative h-48 w-full overflow-hidden rounded-xl border border-[#d4af37]/30 bg-[#0e0e0e]">
                <img
                  src="/images/discover-royal-kundan.jpg"
                  alt="AAA Galaxy Royal Kundan Collection"
                  className="h-full w-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rounded-full border border-[#f2ca50]/40 bg-[#131313]/85 px-3 py-1 text-[10px] font-semibold tracking-widest uppercase text-[#f2ca50]">
                  Handcrafted in India
                </span>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#f2ca50]">
                  ROYAL ATELIER PRIVILEGES
                </p>
                <h2 className="font-serif text-[26px] leading-[34px] font-medium text-[#e5e2e1]">
                  Heirloom Kundan &amp; Celestial Resin Art
                </h2>
                <p className="text-[13px] leading-[20px] text-[#d0c5af]">
                  Sync your wishlist, custom jewelry sizes, saved addresses,
                  and 10-stamp rewards seamlessly across phones, tablets, and
                  desktops.
                </p>
              </div>
            </div>

            <div className="space-y-3 border-t border-[#4d4635]/40 pt-5 text-[12px] text-[#d0c5af]">
              <div className="flex items-center gap-2.5">
                <Award className="h-4 w-4 text-[#f2ca50] shrink-0" />
                <span>+250 Welcome Points &amp; 1st Loyalty Stamp on sign up</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-4 w-4 text-[#f2ca50] shrink-0" />
                <span>Complimentary Atelier Priority Packaging &amp; Delivery</span>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#f2ca50] shrink-0" />
                <span>Instant 6-Digit OTP or Password Member Access</span>
              </div>
            </div>
          </aside>

          {/* Auth Card */}
          <LuxuryFadeIn className="lg:col-span-7 rounded-2xl border border-[#4d4635]/60 bg-[#1c1b1b]/90 p-5 sm:p-8 shadow-2xl backdrop-blur-xl">
            <div className="mb-6 flex flex-col items-center text-center">
              <div className="mb-3 h-14 w-14 rounded-full bg-gradient-to-br from-[#f2ca50] via-[#d4af37] to-[#5d4200] p-0.5 shadow-[0_0_24px_rgba(212,175,55,0.25)]">
                <img
                  src="/images/logo-a.png"
                  alt="AAA Galaxy Crest"
                  className="h-full w-full rounded-full bg-[#0e0e0e] object-cover"
                />
              </div>
              <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#f2ca50]">
                {eyebrow}
              </span>
              <h1 className="mt-1 font-serif text-[26px] sm:text-[30px] leading-[34px] sm:leading-[38px] font-medium tracking-[-0.01em] text-[#e5e2e1]">
                {title}
              </h1>
              <p className="mt-1 text-[13px] leading-[18px] text-[#d0c5af]">
                {subtitle}
              </p>
            </div>

            {children}
          </LuxuryFadeIn>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
