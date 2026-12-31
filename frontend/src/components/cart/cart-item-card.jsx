import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Minus, Plus, X } from "lucide-react";
import { formatINR } from "@/lib/data";

/**
 * Single shopping bag line item card with quantity stepper and remove button.
 */
export function CartItemCard({ item, onRemove, onChangeQty }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20, transition: { duration: 0.2 } }}
      className="flex items-center gap-3.5 sm:gap-4 rounded-lg border border-[#4d4635]/60 bg-[#1c1b1b]/75 p-3.5 sm:p-4 backdrop-blur-md transition-all duration-200 hover:border-[#f2ca50]/50"
    >
      <Link
        to={`/product/${item.slug}`}
        className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-lg border border-[#4d4635]/40 bg-[#0e0e0e]"
      >
        <img
          src={item.image}
          alt={item.title}
          className="h-full w-full object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-1.5">
          <Link to={`/product/${item.slug}`} className="min-w-0">
            <h2 className="truncate text-[16px] sm:text-[18px] leading-[22px] sm:leading-[24px] font-semibold tracking-[0.01em] text-[#e5e2e1] hover:text-[#f2ca50] transition-colors">
              {item.title}
            </h2>
          </Link>
          <button
            type="button"
            aria-label={`Remove ${item.title}`}
            onClick={() => onRemove(item)}
            className="shrink-0 text-[#d0c5af] hover:text-[#f2ca50] active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-[15px] sm:text-[16px] leading-[22px] font-semibold text-[#f2ca50]">
            {formatINR(item.price)}
          </span>
          <div className="inline-flex items-center gap-2 rounded-lg border border-[#4d4635]/60 bg-[#0e0e0e] px-1.5 py-0.5">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={() => onChangeQty(item.productId, -1)}
              className="flex h-6 w-6 items-center justify-center text-[#d0c5af] hover:text-[#f2ca50] active:scale-95 transition-all cursor-pointer"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-4 text-center text-[13px] font-semibold text-[#e5e2e1]">
              {item.quantity}
            </span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={() => onChangeQty(item.productId, 1)}
              className="flex h-6 w-6 items-center justify-center text-[#d0c5af] hover:text-[#f2ca50] active:scale-95 transition-all cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
