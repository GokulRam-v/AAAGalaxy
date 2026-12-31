import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-[13px] font-semibold tracking-[0.08em] uppercase transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-container focus-visible:ring-offset-2 focus-visible:ring-offset-surface cursor-pointer",
  {
    variants: {
      variant: {
        gold: "bg-gradient-to-r from-[#d4af37] to-[#e8c176] text-[#241a00] shadow-sm hover:brightness-110",
        goldBright:
          "bg-gradient-to-r from-[#f2ca50] via-[#d4af37] to-[#c9a45c] text-[#241a00] shadow-[0_8px_28px_-6px_rgba(212,175,55,0.28)] hover:brightness-110",
        outlineGold:
          "border border-[#d4af37]/40 bg-[#1c1b1b] text-[#e5e2e1] hover:border-[#f2ca50] hover:text-[#f2ca50]",
        softGold:
          "border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#131313]",
        outlineMuted:
          "border border-[#4d4635] bg-[#1c1b1b] text-[#e5e2e1] hover:border-[#f2ca50] hover:text-[#f2ca50]",
        ghost:
          "text-[#d0c5af] hover:text-[#f2ca50] hover:bg-white/5 normal-case tracking-normal",
      },
      size: {
        default: "h-11 px-6 py-2.5",
        sm: "h-8 px-3 text-[11px] tracking-[0.06em]",
        lg: "h-12 px-6 py-3.5",
        icon: "h-10 w-10 p-0 rounded-full",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
  }
);

const Button = React.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
