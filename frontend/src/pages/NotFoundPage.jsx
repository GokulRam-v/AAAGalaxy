import React from "react";
import { Link } from "react-router-dom";
import { Compass, Home } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { LuxuryFadeIn } from "@/components/motion/luxury-motion";

/**
 * Fallback 404 page rendered for unmatched routes.
 */
export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
      <AppHeader variant="storefront" showLogoEmblem={true} showSearch={true} />

      <main className="mx-auto flex flex-1 w-full max-w-md flex-col items-center justify-center px-5 py-16 text-center">
        <LuxuryFadeIn className="w-full rounded-2xl border border-[#4d4635]/60 bg-[#1c1b1b] p-8 shadow-2xl space-y-5">
          <div className="mx-auto h-16 w-16 rounded-full bg-gradient-to-br from-[#f2ca50] via-[#d4af37] to-[#5d4200] p-0.5">
            <img
              src="/images/logo-a.png"
              alt="AAA Galaxy"
              className="h-full w-full rounded-full bg-[#0e0e0e] object-cover"
            />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#f2ca50]">
              ERROR 404
            </span>
            <h1 className="font-serif text-[28px] leading-[36px] font-medium text-[#e5e2e1]">
              Piece Not Found
            </h1>
            <p className="text-[13px] leading-[20px] text-[#d0c5af]">
              This atelier page may have been moved or archived. Explore our
              latest resin art and Kundan heirlooms below.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <Link
              to="/"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f2ca50] to-[#d4af37] px-6 py-3.5 text-[13px] font-semibold tracking-[0.08em] uppercase text-[#241a00] hover:brightness-110 transition-all"
            >
              <Home className="h-4 w-4" />
              <span>RETURN HOME</span>
            </Link>
            <Link
              to="/collections"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#d4af37]/40 bg-[#131313] px-6 py-3.5 text-[13px] font-semibold tracking-[0.08em] uppercase text-[#f2ca50] hover:border-[#f2ca50] transition-all"
            >
              <Compass className="h-4 w-4" />
              <span>BROWSE COLLECTIONS</span>
            </Link>
            <Link
              to="/support"
              className="pt-1 text-[12px] text-[#d0c5af] hover:text-[#f2ca50] underline underline-offset-4 transition-colors"
            >
              Help &amp; Support Concierge
            </Link>
          </div>
        </LuxuryFadeIn>
      </main>

      <AppFooter />
    </div>
  );
}
