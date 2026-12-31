import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, HelpCircle, Instagram, MapPin } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import {
  AtelierInquiryForm,
  DirectContactCards,
} from "@/components/support/contact-support-sections";
import { BRAND_CONTACT } from "@/lib/data";
import { LuxuryFadeIn } from "@/components/motion/luxury-motion";

/**
 * Contact & Social Studio page.
 */
export default function ContactPage() {
  return (
    <div className="relative min-h-screen bg-[#131313] text-[#e5e2e1] overflow-x-clip flex flex-col">
      <div className="pointer-events-none fixed left-1/2 top-0 h-72 w-96 -translate-x-1/2 rounded-full bg-[#d4af37]/10 blur-3xl" />

      <AppHeader variant="storefront" showSearch={true} />

      <main className="relative z-10 mx-auto flex-1 w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-16 space-y-8">
        <LuxuryFadeIn className="max-w-2xl space-y-2">
          <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#f2ca50]">
            CONNECT WITH THE ATELIER
          </span>
          <h1 className="font-serif text-[30px] sm:text-[38px] leading-[38px] sm:leading-[46px] font-medium tracking-[-0.01em] text-[#e5e2e1]">
            Contact &amp; Social Studio
          </h1>
          <p className="text-[14px] sm:text-[15px] leading-[22px] text-[#d0c5af]">
            Reach AAA Galaxy directly for bespoke resin art, custom Kundan
            bridal commissions, or studio assistance.
          </p>
        </LuxuryFadeIn>

        <DirectContactCards />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 lg:items-start">
          <div className="lg:col-span-7">
            <AtelierInquiryForm
              heading="Write to AAA Galaxy"
              subheading="Looking for custom resin keepsakes or bridal sets? Leave a note and we will reply promptly."
            />
          </div>

          <aside className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-[#4d4635]/60 bg-[#1c1b1b] p-5 sm:p-6 space-y-4">
              <h2 className="font-serif text-[22px] font-medium text-[#e5e2e1]">
                Studio Details
              </h2>

              <div className="space-y-3 text-[13px] text-[#d0c5af]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#f2ca50] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#e5e2e1]">Location</p>
                    <p>{BRAND_CONTACT.location}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#f2ca50] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#e5e2e1]">Concierge Hours</p>
                    <p>{BRAND_CONTACT.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#d4af37]/40 bg-gradient-to-br from-[#201f1f] to-[#131313] p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-2.5 text-[#f2ca50]">
                <Instagram className="h-5 w-5" />
                <span className="text-[11px] font-semibold tracking-[0.12em] uppercase">
                  FEATURED SOCIAL CHANNEL
                </span>
              </div>
              <div>
                <h3 className="font-serif text-[20px] font-medium text-[#e5e2e1]">
                  {BRAND_CONTACT.instagramHandle}
                </h3>
                <p className="mt-1 text-[13px] leading-[19px] text-[#d0c5af]">
                  Watch resin pouring reels, custom nameplates, and limited
                  Kundan drops on Instagram.
                </p>
              </div>
              <a
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c176] px-4 py-3 text-[12px] font-semibold tracking-wider uppercase text-[#241a00] hover:brightness-110 transition-all"
              >
                <Instagram className="h-4 w-4" />
                <span>Open Instagram</span>
              </a>
            </div>

            <Link
              to="/support"
              className="group flex items-center justify-between rounded-xl border border-[#4d4635]/60 bg-[#1c1b1b] p-4 hover:border-[#f2ca50]/60 transition-colors"
            >
              <div className="flex items-center gap-3">
                <HelpCircle className="h-5 w-5 text-[#f2ca50]" />
                <div>
                  <p className="text-[14px] font-semibold text-[#e5e2e1]">
                    Need Help &amp; FAQs?
                  </p>
                  <p className="text-[12px] text-[#d0c5af]">
                    Care guide, shipping &amp; returns
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[#d4af37] group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </aside>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
