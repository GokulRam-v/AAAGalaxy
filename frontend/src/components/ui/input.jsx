import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef(({ className, type, ...props }, ref) => {
  return (
    <input
      type={type}
      className={cn(
        "flex w-full rounded-lg border border-[#4d4635]/50 bg-[#1c1b1b] px-4 py-3 text-[14px] leading-[20px] text-[#e5e2e1] placeholder:text-[#d0c5af]/60 transition-all duration-200 focus:border-[#d4af37] focus:outline-none focus:ring-1 focus:ring-[#d4af37]/40 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      ref={ref}
      {...props}
    />
  );
});
Input.displayName = "Input";

export { Input };
