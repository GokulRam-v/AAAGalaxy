import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines conditional Tailwind class names cleanly without duplicates.
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
