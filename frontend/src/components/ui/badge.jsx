import * as React from "react";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium tracking-[0.06em] transition-colors",
  {
    variants: {
      variant: {
        goldSolid: "bg-[#d4af37] text-[#241a00] font-semibold",
        goldOutline:
          "border border-[#d4af37]/40 bg-[#5d4200]/50 text-[#f2ca50]",
        muted:
          "border border-[#4d4635]/50 bg-[#2a2a2a] text-[#d0c5af]",
        pill: "border border-[#d4af37]/30 bg-[#201f1f] text-[#f2ca50]",
      },
    },
    defaultVariants: {
      variant: "goldOutline",
    },
  }
);

function Badge({ className, variant, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
