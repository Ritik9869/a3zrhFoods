"use client";

import { Link } from "@/i18n/navigation";
import { useEnquiryBasket } from "@/context/EnquiryBasketContext";
import { useTranslations } from "next-intl";

export function FloatingEnquiryButton() {
  const { count } = useEnquiryBasket();
  const tb = useTranslations("brandedProducts");

  if (count === 0) return null;

  return (
    <Link
      href="/enquiry"
      className="fixed bottom-20 end-4 z-40 flex items-center gap-2 rounded-full bg-secondary px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 md:bottom-6"
      aria-label={tb("viewEnquiryListCount", { count })}
    >
      <span aria-hidden="true">📋</span>
      {tb("viewEnquiryListCount", { count })}
    </Link>
  );
}
