import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Gem, Heart, Layers, Sparkles, Star } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { formatINR, getProductBySlug } from "@/lib/data";
import { useStore } from "@/context/store-context";
import { cn } from "@/lib/utils";

/**
 * Product Detail screen showing craftsmanship rows, wishlist toggle, Add to Bag, and Buy Now.
 */
export function ProductDetailClient({ slug }) {
  const navigate = useNavigate();
  const {
    products,
    isWishlisted,
    toggleWishlist,
    addToCart,
    setBuyNowProduct,
    showToast,
  } = useStore();
  const product = getProductBySlug(slug, products);

  const wishlisted = isWishlisted(product.id);

  const handleToggleWishlist = () => {
    const added = toggleWishlist(product.id);
    showToast(added ? "Saved to Wishlist" : "Removed from Wishlist");
  };

  const handleAddToBag = () => {
    addToCart(product, 1);
    showToast(`${product.title} added to bag`);
  };

  const handleBuyNow = () => {
    setBuyNowProduct(product);
    navigate("/checkout?mode=buy-now");
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.clipboard && url) {
        await navigator.clipboard.writeText(url);
      }
    } catch {
      // Ignore clipboard permission errors
    }
    showToast("Product link copied");
  };

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
      <AppHeader
        variant="product"
        productWishlisted={wishlisted}
        onToggleProductWishlist={handleToggleWishlist}
        onShareProduct={handleShare}
      />

      <main className="mx-auto flex-1 w-full max-w-md sm:max-w-2xl lg:max-w-6xl px-4 sm:px-6 lg:px-8 pt-2 sm:pt-4 lg:pt-8 pb-16">
        <div className="flex flex-col lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-12 lg:items-start">
          {/* Hero Product Photo */}
          <motion.section
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative mb-6 flex aspect-[4/4.2] w-full items-center justify-center overflow-hidden rounded-xl bg-[#0e0e0e] border border-[#4d4635]/40 lg:col-span-6 lg:mb-0 lg:sticky lg:top-24"
          >
            <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#131313] via-transparent to-transparent" />
            <div className="pointer-events-none absolute inset-8 rounded-full bg-[#f2ca50]/15 blur-3xl" />
            <img
              src={product.image}
              alt={product.title}
              className="relative z-0 h-full w-full object-cover"
            />
          </motion.section>

          <div className="flex flex-col lg:col-span-6">
            <section className="mb-4">
              <h1 className="font-serif text-[28px] leading-[36px] font-medium tracking-tight text-[#e5e2e1]">
                {product.title}
              </h1>
              <p className="mt-1 text-[14px] leading-[20px] tracking-[0.01em] text-[#d0c5af]">
                {product.subtitle}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-0.5 text-[#f2ca50]">
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-4 w-4 fill-[#f2ca50] text-[#f2ca50]"
                        strokeWidth={1.75}
                      />
                    ))}
                  </div>
                  <span className="ml-1 text-[12px] leading-[18px] text-[#e5e2e1]">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="text-[12px] leading-[18px] text-[#d0c5af]">
                    ({product.reviewsCount} Reviews)
                  </span>
                </div>
                <span className="font-serif text-[22px] leading-[28px] font-medium text-[#f2ca50]">
                  {formatINR(product.price)}
                </span>
              </div>
            </section>

            <section className="mb-6">
              <p className="text-[14px] leading-relaxed tracking-[0.01em] text-[#d0c5af]">
                {product.description}
              </p>
            </section>

            {/* Craftsmanship Specs */}
            <section className="mb-8">
              <h2 className="mb-4 text-[13px] leading-[16px] font-semibold tracking-[0.08em] uppercase text-[#e5e2e1]">
                CRAFTSMANSHIP DETAILS
              </h2>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between rounded-lg border border-[#4d4635]/60 bg-[#1c1b1b] px-4 py-3">
                  <div className="flex items-center gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f2ca50]/30 bg-[#2a2a2a] text-[#f2ca50]">
                      <Layers className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </div>
                    <div>
                      <span className="block text-[11px] leading-[14px] font-medium tracking-[0.06em] uppercase text-[#f2ca50]">
                        BASE
                      </span>
                      <span className="text-[14px] leading-[20px] text-[#e5e2e1]">
                        {product.craftsmanship.base}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-[#4d4635]/60 bg-[#1c1b1b] px-4 py-3">
                  <div className="flex items-center gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f2ca50]/30 bg-[#2a2a2a] text-[#f2ca50]">
                      <Gem className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </div>
                    <div>
                      <span className="block text-[11px] leading-[14px] font-medium tracking-[0.06em] uppercase text-[#f2ca50]">
                        SETTING
                      </span>
                      <span className="text-[14px] leading-[20px] text-[#e5e2e1]">
                        {product.craftsmanship.setting}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-[#4d4635]/60 bg-[#1c1b1b] px-4 py-3">
                  <div className="flex items-center gap-4">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f2ca50]/30 bg-[#2a2a2a] text-[#f2ca50]">
                      <Sparkles className="h-[18px] w-[18px]" strokeWidth={1.75} />
                    </div>
                    <div>
                      <span className="block text-[11px] leading-[14px] font-medium tracking-[0.06em] uppercase text-[#f2ca50]">
                        FINISH
                      </span>
                      <span className="text-[14px] leading-[20px] text-[#e5e2e1]">
                        {product.craftsmanship.finish}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Primary Actions */}
            <section className="mt-auto flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleAddToBag}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#f2ca50] to-[#d4af37] px-6 py-3.5 text-[13px] leading-[16px] font-semibold tracking-[0.08em] uppercase text-[#241a00] shadow-lg shadow-[#f2ca50]/10 hover:brightness-110 active:scale-95 transition-all duration-200 cursor-pointer"
              >
                <span>ADD TO BAG</span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleToggleWishlist}
                  className={cn(
                    "flex w-full items-center justify-center gap-2 rounded-lg border bg-[#1c1b1b] px-5 py-3.5 text-[13px] leading-[16px] font-semibold tracking-[0.08em] uppercase transition-all duration-200 active:scale-95 cursor-pointer",
                    wishlisted
                      ? "border-[#f2ca50] text-[#f2ca50]"
                      : "border-[#f2ca50]/40 text-[#e5e2e1] hover:border-[#f2ca50] hover:text-[#f2ca50]"
                  )}
                >
                  <Heart
                    className={cn("h-[18px] w-[18px]", wishlisted && "fill-[#f2ca50]")}
                    strokeWidth={1.75}
                  />
                  <span>{wishlisted ? "WISHLISTED" : "ADD TO WISHLIST"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#d4af37] bg-[#0e0e0e] px-5 py-3.5 text-[13px] leading-[16px] font-semibold tracking-[0.08em] uppercase text-[#d4af37] hover:bg-[#f2ca50]/10 active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  <span>BUY NOW</span>
                </button>
              </div>
            </section>
          </div>
        </div>
      </main>

      <AppFooter />
    </div>
  );
}
