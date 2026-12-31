import React from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import { AppHeader } from "@/components/layout/app-header";
import { AppFooter } from "@/components/layout/app-footer";
import { useStore } from "@/context/store-context";
import { formatINR } from "@/lib/data";

const WISHLIST_IMG_OVERRIDE = {
  "midnight-galaxy-clock": "/images/wishlist-clock.jpg",
  "royal-noor-choker": "/images/wishlist-choker.jpg",
  "emerald-platter-set": "/images/wishlist-emerald-platter.jpg",
};

export default function WishlistPage() {
  const { wishlistProducts, removeFromWishlist, addToCart, showToast } =
    useStore();

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] flex flex-col">
      <AppHeader variant="storefront" showSearch={true} />

      <main className="mx-auto flex-1 w-full max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        <div className="mb-6 sm:mb-8 text-center">
          <h1 className="font-serif text-[28px] sm:text-[34px] leading-[36px] sm:leading-[42px] font-medium tracking-[-0.01em] text-[#e5e2e1]">
            Your Wishlist
          </h1>
          <p className="mt-1 text-[12px] sm:text-[13px] leading-[18px] tracking-[0.02em] text-[#d0c5af]">
            {wishlistProducts.length}{" "}
            {wishlistProducts.length === 1 ? "item" : "items"}
          </p>
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence initial={false}>
            {wishlistProducts.map((product) => {
              const thumb = WISHLIST_IMG_OVERRIDE[product.id] ?? product.image;
              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -24, transition: { duration: 0.2 } }}
                  className="flex items-center gap-4 rounded-lg border border-[#4d4635] bg-[#1c1b1b] p-4 transition-colors duration-200 hover:border-[#f2ca50]/60"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-[#4d4635]/50 bg-[#0e0e0e]"
                  >
                    <img
                      src={thumb}
                      alt={product.title}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <Link to={`/product/${product.slug}`}>
                          <h2 className="truncate text-[16px] leading-[22px] font-semibold tracking-[0.01em] text-[#e5e2e1] hover:text-[#f2ca50] transition-colors">
                            {product.title}
                          </h2>
                        </Link>
                        <p className="mt-0.5 truncate text-[12px] leading-[18px] tracking-[0.02em] text-[#d0c5af]">
                          {product.wishlistSubtitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        aria-label={`Remove ${product.title}`}
                        onClick={() => {
                          removeFromWishlist(product.id);
                          showToast(`${product.title} removed from wishlist`);
                        }}
                        className="p-1 text-[#d0c5af] hover:text-[#ffb4ab] active:scale-95 transition-all duration-200 cursor-pointer shrink-0"
                      >
                        <Trash2 className="h-[18px] w-[18px]" strokeWidth={1.75} />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <span className="text-[16px] leading-[22px] font-semibold text-[#e5e2e1]">
                        {formatINR(product.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(product, 1);
                          showToast(`${product.title} added to bag`);
                        }}
                        className="rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c176] px-4 py-1.5 text-[11px] leading-[14px] font-bold tracking-wider uppercase text-[#3c2f00] hover:brightness-105 active:scale-95 transition-all duration-200 cursor-pointer"
                      >
                        ADD TO BAG
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </section>

        {wishlistProducts.length === 0 && (
          <div className="rounded-xl border border-[#4d4635]/50 bg-[#1c1b1b] p-8 text-center">
            <p className="font-serif text-[20px] text-[#e5e2e1]">
              Your wishlist is currently empty
            </p>
            <p className="mt-1 text-[13px] text-[#d0c5af]">
              Save your favorite Kundan &amp; Resin treasures to revisit anytime.
            </p>
            <Link
              to="/collections"
              className="mt-4 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e8c176] px-6 py-2.5 text-[12px] font-semibold tracking-widest uppercase text-[#241a00] hover:brightness-110 transition-all"
            >
              Explore Collections
            </Link>
          </div>
        )}
      </main>

      <AppFooter />
    </div>
  );
}
