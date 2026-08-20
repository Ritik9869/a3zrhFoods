import { clsx, type ClassValue } from "clsx";
import type { Locale, LocalizedString } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function t(text: LocalizedString, locale: Locale): string {
  return text[locale] ?? text.en;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getWhatsAppUrl(number: string, message: string): string {
  const clean = number.replace(/\D/g, "");
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
}
