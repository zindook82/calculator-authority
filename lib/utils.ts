import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Safely merge Tailwind + conditional classNames
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
