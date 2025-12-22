import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Combines clsx and tailwind-merge for optimal class name handling.
 * Use this for all dynamic className compositions.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
