import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { formatINR } from "@/lib/data";
import { useStore } from "@/context/store-context";
import { LuxuryFadeIn } from "@/components/motion/luxury-motion";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Resin", "Kundan", "Bridal", "Decor"];

export default function CollectionsPage() {
  const { products, collections } = useStore();
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const trimmed = query.trim().toLowerCase();

  const filteredCollections = useMemo(() => {
    return collections.filter((c) => {
      const matchesCat =
        activeCategory === "All" || c.category === activeCategory;
      const matchesQuery =
        !trimmed ||
        c.title.toLowerCase().includes(trimmed) ||
        c.description.toLowerCase().includes(trimmed) ||
        c.category.toLowerCase().includes(trimmed);
      return matchesCat && matchesQuery;
    });
  }, [collections, trimmed, activeCategory]);

  const matchingProducts = useMemo(() => {
    if (!trimmed && activeCategory === "All") return [];
    const matchedSlugs = new Set(filteredCollections.map((c) => c.productSlug));
    return products.filter((p) => {
      if (matchedSlugs.has(p.slug)) return false;
      const matchesCat =
        activeCategory === "All" || p.category === activeCategory;
      const matchesQuery =
        !trimmed ||
        p.title.toLowerCase().includes(trimmed) ||
        p.subtitle.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed);
      return matchesCat && matchesQuery;
    });
  }, [products, trimmed, activeCategory, filteredCollections]);

  const totalMatches = filteredCollections.length + matchingProducts.length;

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
      <AppHeader variant="storefront" showSearch={true} />

      <main className="mx-auto flex-1 w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        <LuxuryFadeIn className="mb-6 sm:mb-8 text-center">
          <h1 className="font-serif text-[28px] sm:text-[34px] leading-[36px] sm:leading-[42px] font-medium tracking-[-0.01em] text-[#e5e2e1]">
            Collections
          </h1>
          <p className="mt-1 text-[14px] leading-[20px] tracking-[0.01em] text-[#d0c5af]">
            Curated artisanal heirlooms &amp; bespoke sets
          </p>
        </LuxuryFadeIn>

        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex-1 md:max-w-md flex items-center gap-3 rounded-lg border border-[#4d4635]/50 bg-[#1c1b1b] px-4 py-2.5 transition-all duration-300 ease-out focus-within:border-[#d4af37]">
            <Search
              className="h-5 w-5 shrink-0 text-[#d4af37]"
              strokeWidth={1.75}
            />
            <input
              id="search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search collections, jewelry, or resin art..."
              aria-label="Search collections, jewelry, or resin art"
              className="w-full border-none bg-transparent p-0 text-[14px] leading-[20px] text-[#e5e2e1] placeholder:text-[#d0c5af]/60 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "shrink-0 rounded-full px-4 py-1.5 text-[12px] font-medium tracking-[0.04em] transition-all duration-200 cursor-pointer",
                  activeCategory === cat
                    ? "bg-[#d4af37] text-[#131313] font-semibold"
                    : "border border-[#4d4635]/60 bg-[#1c1b1b] text-[#d0c5af] hover:border-[#d4af37]/50 hover:text-[#f2ca50]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <section
          id="collections-list"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5"
        >
          {filteredCollections.map((col, idx) => (
            <motion.article
              key={col.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-[#4d4635]/50 bg-[#1c1b1b] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#f2ca50]/60 hover:shadow-[0_8px_24px_-4px_rgba(212,175,55,0.18)]"
            >
              <div>
                <div className="relative h-36 sm:h-48 overflow-hidden bg-[#0e0e0e]">
                  <img
                    src={col.image}
                    alt={col.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c1b1b] via-[#1c1b1b]/40 to-transparent" />
                </div>
                <div className="px-3 pt-3">
                  <h2 className="font-serif text-[16px] leading-[22px] font-semibold text-[#e5e2e1]">
                    {col.title}
                  </h2>
                  <p className="mt-1 text-[12px] leading-[18px] tracking-[0.02em] text-[#d0c5af]">
                    {col.description}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 p-3 pt-2">
                <div className="flex items-center justify-between text-[11px] leading-[14px]">
                  <span className="text-[16px] font-semibold text-white">
                    {formatINR(col.price)}
                  </span>
                  <span className="flex items-center gap-1 text-[#d4af37]">
                    <span className="text-[#d4af37]">★</span>
                    <span className="text-white">{col.rating.toFixed(1)}</span>
                  </span>
                </div>
                <Link
                  to={`/product/${col.productSlug}`}
                  className="mt-1 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-[#d4af37] transition-all duration-300 ease-out hover:bg-[#d4af37] hover:text-[#131313] active:scale-95"
                >
                  View Details →
                </Link>
              </div>
            </motion.article>
          ))}

          {matchingProducts.map((product, idx) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-[#4d4635]/50 bg-[#1c1b1b] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#f2ca50]/60 hover:shadow-[0_8px_24px_-4px_rgba(212,175,55,0.18)]"
            >
              <div>
                <div className="relative h-36 sm:h-48 overflow-hidden bg-[#0e0e0e]">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c1b1b] via-[#1c1b1b]/40 to-transparent" />
                </div>
                <div className="px-3 pt-3">
                  <h2 className="font-serif text-[16px] leading-[22px] font-semibold text-[#e5e2e1]">
                    {product.title}
                  </h2>
                  <p className="mt-1 text-[12px] leading-[18px] tracking-[0.02em] text-[#d0c5af]">
                    {product.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 p-3 pt-2">
                <div className="flex items-center justify-between text-[11px] leading-[14px]">
                  <span className="text-[16px] font-semibold text-white">
                    {formatINR(product.price)}
                  </span>
                  <span className="flex items-center gap-1 text-[#d4af37]">
                    <span className="text-[#d4af37]">★</span>
                    <span className="text-white">
                      {product.rating.toFixed(1)}
                    </span>
                  </span>
                </div>
                <Link
                  to={`/product/${product.slug}`}
                  className="mt-1 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#d4af37]/40 bg-[#d4af37]/10 px-3 py-2 text-[11px] font-semibold tracking-[0.08em] text-[#d4af37] transition-all duration-300 ease-out hover:bg-[#d4af37] hover:text-[#131313] active:scale-95"
                >
                  View Details →
                </Link>
              </div>
            </motion.article>
          ))}
        </section>

        {totalMatches === 0 && (
          <div className="mt-12 rounded-xl border border-[#4d4635]/40 bg-[#1c1b1b] p-8 text-center">
            <p className="font-serif text-[20px] text-[#e5e2e1]">
              No pieces matched &ldquo;{query}&rdquo;
            </p>
            <p className="mt-1 text-[13px] text-[#d0c5af]">
              Try searching for Kundan, Resin, Bridal, Choker, or Clock.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              className="mt-4 rounded-lg border border-[#d4af37]/40 bg-[#d4af37]/10 px-4 py-2 text-[12px] font-semibold text-[#d4af37] hover:bg-[#d4af37] hover:text-[#131313] transition-colors cursor-pointer"
            >
              Show All Collections
            </button>
          </div>
        )}
      </main>

      <AppFooter />
    </div>
  );
}
