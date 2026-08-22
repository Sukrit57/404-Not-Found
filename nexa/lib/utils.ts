import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes with conflict resolution.
 * Later classes win; e.g. cn("p-4", "p-6") → "p-6".
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}