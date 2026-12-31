import React from "react";
import { Link } from "react-router-dom";
import {
  Award,
  KeyRound,
  MessageSquare,
  ReceiptText,
  ShoppingBag,
} from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import {
  AtelierInquiryForm,
  DirectContactCards,
  SupportFaqAccordion,
} from "@/components/support/contact-support-sections";
import { LuxuryFadeIn } from "@/components/motion/luxury-motion";

const QUICK_HELP_LINKS = [
  {
    href: "/orders",
    title: "Track My Order",
    desc: "Live order progress & past invoices",
    icon: ReceiptText,
  },
  {
    href: "/loyalty",
    title: "Stamps & Rewards",
    desc: "10-stamp card rules & redemptions",
    icon: Award,
  },
  {
    href: "/cart",
    title: "Bag & Promo Codes",
    desc: "Apply ROYAL10 or update shipping",
    icon: ShoppingBag,
  },
  {
    href: "/forgot-password",
    title: "Account Recovery",
    desc: "Reset password via 6-digit OTP",
    icon: KeyRound,
  },
];

/**
 * Help & Support Center with quick links, FAQs, and support inquiry form.
 */
export default function SupportPage() {
  return (
    <div className="relative min-h-screen bg-[#131313] text-[#e5e2e1] overflow-x-clip flex flex-col">
      <div className="pointer-events-none fixed left-1/2 top-0 h-72 w-96 -translate-x-1/2 rounded-full bg-[#d4af37]/10 blur-3xl" />

      <AppHeader variant="storefront" showSearch={true} />

      <main className="relative z-10 mx-auto flex-1 w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-16 space-y-10">
        <LuxuryFadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <span className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#f2ca50]">
              CONCIERGE CARE CENTER
            </span>
            <h1 className="font-serif text-[30px] sm:text-[38px] leading-[38px] sm:leading-[46px] font-medium tracking-[-0.01em] text-[#e5e2e1]">
              Help &amp; Support
            </h1>
            <p className="text-[14px] sm:text-[15px] leading-[22px] text-[#d0c5af]">
              Answers for bespoke crafting, shipping timelines, care guides, and
              direct Royal Concierge assistance.
            </p>
          </div>

          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-[#d4af37]/50 bg-[#1c1b1b] px-4 py-2.5 text-[12px] font-semibold tracking-wider uppercase text-[#f2ca50] hover:bg-[#d4af37]/15 transition-colors"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Contact &amp; Socials</span>
          </Link>
        </LuxuryFadeIn>

        <section
          aria-label="Quick Self-Service"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
        >
          {QUICK_HELP_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                to={item.href}
                className="group flex items-center gap-3.5 rounded-xl border border-[#4d4635]/50 bg-[#1c1b1b] p-4 transition-all duration-200 hover:border-[#f2ca50]/60 hover:bg-[#201f1f]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#d4af37]/30 bg-[#131313] text-[#f2ca50]">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold text-[#e5e2e1] group-hover:text-[#f2ca50] transition-colors">
                    {item.title}
                  </p>
                  <p className="truncate text-[12px] text-[#d0c5af]">
                    {item.desc}
                  </p>
                </div>
              </Link>
            );
          })}
        </section>

        <DirectContactCards />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-start">
          <div className="lg:col-span-6">
            <SupportFaqAccordion />
          </div>
          <div className="lg:col-span-6">
            <AtelierInquiryForm
              heading="Submit a Support Request"
              subheading="Need help with an existing order or jewelry sizing? Create a support ticket below."
            />
          </div>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
