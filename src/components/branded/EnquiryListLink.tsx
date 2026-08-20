"use client";

import { Link } from "@/i18n/navigation";
import { useEnquiryBasket } from "@/context/EnquiryBasketContext";
import { useTranslations } from "next-intl";

export function EnquiryListLink({ className }: { className?: string }) {
  const { count } = useEnquiryBasket();
  const tb = useTranslations("brandedProducts");

  return (
    <Link
      href="/enquiry"
      className={className}
      aria-label={tb("enquiryListTitle")}
    >
      {tb("enquiryListNav")}
      {count > 0 ? (
        <span className="ms-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-secondary px-1 text-xs font-bold text-white">
          {count}
        </span>
      ) : null}
    </Link>
  );
}
