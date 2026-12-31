import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { ProductCard } from "@/components/store/product-card";
import { HERO_SLIDES } from "@/lib/data";
import { useStore } from "@/context/store-context";
import { LuxuryFadeIn } from "@/components/motion/luxury-motion";
import { cn } from "@/lib/utils";

const EXPLORE_SLUGS = [
  "chandbali-kundan-earrings",
  "galaxy-resin-set",
  "emerald-platter-set",
  "maharani-kundan-bracelet",
];

const BEST_SELLER_SLUGS = [
  "midnight-galaxy-clock",
  "royal-noor-choker",
  "maharani-kundan-choker",
  "chandbali-kundan-earrings",
];

export default function HomePage() {
  const { products } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);

  const exploreProducts = products.filter((p) =>
    EXPLORE_SLUGS.includes(p.slug)
  );
  const bestSellerProducts = products.filter((p) =>
    BEST_SELLER_SLUGS.includes(p.slug)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, []);

  const activeSlide = HERO_SLIDES[slideIdx];

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
      <AppHeader variant="storefront" showLogoEmblem={true} showSearch={true} />

      <main className="mx-auto flex-1 w-full max-w-7xl px-0 sm:px-6 lg:px-8 pb-16">
        <section className="relative w-full overflow-hidden bg-[#0e0e0e] sm:mt-4 sm:rounded-2xl sm:border sm:border-[#4d4635]/40">
          <div className="relative h-80 sm:h-96 md:h-[440px] lg:h-[520px] xl:h-[560px] w-full">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSlide.id}
                src={activeSlide.image}
                alt={activeSlide.alt}
                initial={{ opacity: 0.35, scale: 1.03 }}
                animate={{ opacity: 0.85, scale: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                className="h-full w-full object-cover object-center"
              />
            </AnimatePresence>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0e0e0e] via-[#0e0e0e]/75 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent" />

            <div className="absolute inset-0 flex max-w-[82%] sm:max-w-md lg:max-w-xl flex-col justify-center px-5 sm:px-8 md:px-12">
              <motion.div
                key={`copy-${activeSlide.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <h1 className="font-serif text-[30px] leading-[36px] sm:text-[38px] sm:leading-[44px] lg:text-[50px] lg:leading-[56px] font-medium tracking-[-0.02em] text-[#e5e2e1]">
                  {activeSlide.headlineTop}
                  <br />
                  <span className="italic text-[#f2ca50]">
                    {activeSlide.headlineAccent}
                  </span>
                </h1>
                <p className="mt-2 sm:mt-3 text-[14px] sm:text-[15px] lg:text-[16px] leading-[22px] tracking-[0.01em] text-[#d0c5af]">
                  {activeSlide.subtitle}
                </p>
                <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#best-sellers"
                    className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c176] px-6 py-2.5 sm:py-3 text-[12px] sm:text-[13px] leading-[16px] font-semibold tracking-[0.08em] uppercase text-[#3c2f00] shadow-sm hover:brightness-110 active:scale-95 transition-all duration-200"
                  >
                    SHOP NOW
                  </a>
                  <Link
                    to="/collections"
                    className="hidden sm:inline-flex items-center justify-center rounded-lg border border-[#d4af37]/50 bg-[#131313]/70 px-5 py-2.5 sm:py-3 text-[12px] sm:text-[13px] leading-[16px] font-semibold tracking-[0.08em] uppercase text-[#f2ca50] backdrop-blur-sm hover:bg-[#d4af37]/15 transition-all duration-200"
                  >
                    VIEW COLLECTIONS
                  </Link>
                </div>
              </motion.div>
            </div>

            <div
              id="hero-dots"
              className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-1.5"
            >
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setSlideIdx(idx)}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                    idx === slideIdx
                      ? "w-4 bg-[#f2ca50]"
                      : "w-1.5 bg-[#4d4635] hover:bg-[#99907c]"
                  )}
                />
              ))}
            </div>
          </div>
        </section>

        <LuxuryFadeIn className="mt-7 sm:mt-10 px-4 sm:px-0">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[13px] sm:text-[14px] leading-[16px] font-semibold tracking-[0.08em] uppercase text-[#e5e2e1]">
              EXPLORE COLLECTIONS
            </h2>
            <Link
              to="/collections"
              className="text-[12px] sm:text-[13px] leading-[18px] tracking-[0.02em] text-[#f2ca50] hover:text-[#e8c176] transition-colors"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {exploreProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </LuxuryFadeIn>

        <LuxuryFadeIn delay={0.08} className="mt-9 sm:mt-12 px-4 sm:px-0">
          <div
            id="best-sellers"
            className="mb-4 flex items-center justify-between scroll-mt-20"
          >
            <h2 className="text-[13px] sm:text-[14px] leading-[16px] font-semibold tracking-[0.08em] uppercase text-[#e5e2e1]">
              BEST SELLERS
            </h2>
            <Link
              to="/collections"
              className="text-[12px] sm:text-[13px] leading-[18px] tracking-[0.02em] text-[#f2ca50] hover:text-[#e8c176] transition-colors"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {bestSellerProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </LuxuryFadeIn>
      </main>

      <AppFooter />
    </div>
  );
}
