import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { formatINR } from "@/lib/data";
import { useStore } from "@/context/store-context";
import { cn } from "@/lib/utils";

/**
 * Product card used in Home grids with quick Add to Bag feedback.
 */
export function ProductCard({ product }) {
  const { addToCart, showToast } = useStore();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product, 1);
    setAdded(true);
    showToast(`${product.title} added to bag`);
    window.setTimeout(() => setAdded(false), 1200);
  };

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="group flex flex-col justify-between rounded-lg border border-[#4d4635]/50 bg-[#1c1b1b] p-2.5 transition-colors duration-300 hover:border-[#f2ca50]/60 hover:shadow-[0_8px_24px_-4px_rgba(212,175,55,0.14)]"
    >
      <div>
        <Link
          to={`/product/${product.slug}`}
          className="relative mb-2.5 block aspect-square w-full overflow-hidden rounded bg-[#0e0e0e]"
        >
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </Link>

        <Link to={`/product/${product.slug}`} className="block">
          <h3 className="truncate text-[16px] leading-[22px] font-semibold tracking-[0.01em] text-[#e5e2e1] group-hover:text-[#f2ca50] transition-colors">
            {product.title}
          </h3>
        </Link>
        <p className="truncate text-[12px] leading-[18px] tracking-[0.02em] text-[#d0c5af]">
          {product.subtitle}
        </p>

        <div className="mt-1.5 flex items-center justify-between">
          <span className="text-[16px] leading-[22px] font-semibold text-[#e5e2e1]">
            {formatINR(product.price)}
          </span>
          <div className="flex items-center gap-1 text-[#f2ca50]">
            <Star className="h-3.5 w-3.5 fill-[#f2ca50] text-[#f2ca50]" />
            <span className="text-[12px] leading-[18px] text-[#d0c5af]">
              {product.rating.toFixed(1)}
            </span>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className={cn(
          "mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] leading-[14px] font-semibold tracking-[0.06em] uppercase transition-all duration-200 active:scale-95 cursor-pointer",
          added
            ? "border border-[#d4af37] bg-[#2a2a2a] text-[#f2ca50]"
            : "bg-gradient-to-r from-[#d4af37] to-[#e8c176] text-[#3c2f00] hover:brightness-110"
        )}
      >
        {added ? (
          <>
            <Check className="h-3.5 w-3.5" />
            <span>ADDED</span>
          </>
        ) : (
          <span>ADD TO BAG</span>
        )}
      </button>
    </motion.article>
  );
}
