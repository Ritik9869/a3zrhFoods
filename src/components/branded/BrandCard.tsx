"use client";

import { BrandImage } from "@/components/common/BrandImage";
import { Link } from "@/i18n/navigation";
import type { Brand } from "@/types/branded";
import type { Locale } from "@/types";
import { countProductsByBrandId, getBrandedCategoryName } from "@/lib/branded-catalog";
import { cn, t } from "@/lib/utils";
import { useTranslations } from "next-intl";

type Props = {
  brand: Brand;
  locale: Locale;
  productCount?: number;
  premium?: boolean;
  className?: string;
};

export function BrandCard({ brand, locale, productCount, premium = true, className }: Props) {
  const tb = useTranslations("brandedProducts");
  const count = productCount ?? countProductsByBrandId(brand.id);
  const primaryCategory = brand.categoryIds[0];
  const categoryLabel = primaryCategory
    ? getBrandedCategoryName(primaryCategory, locale)
    : "";

  return (
    <Link
      href={`/products/branded-products/${brand.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[18px] border border-[rgba(11,31,51,0.10)] bg-surface shadow-[0_8px_30px_rgba(11,31,51,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary/40 hover:shadow-[0_12px_40px_rgba(11,31,51,0.10)]",
        className
      )}
    >
      <div className="overflow-hidden">
        <BrandImage
          brand={brand}
          categoryLabel={categoryLabel}
          variant="card"
          className="transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold uppercase tracking-wide text-primary">{brand.name}</h3>
        {categoryLabel ? (
          <p className="mt-1 text-sm font-semibold text-secondary">{categoryLabel}</p>
        ) : null}
        {brand.shortDescription ? (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
            {t(brand.shortDescription, locale)}
          </p>
        ) : null}
        <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-accent">
          {count > 0 ? tb("productCount", { count }) : tb("availableForEnquiry")}
        </p>
        <div className="mt-auto pt-4">
          <span
            className={cn(
              "inline-flex w-full items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors",
              premium
                ? "bg-primary text-white group-hover:bg-secondary"
                : "border border-border bg-surface text-primary group-hover:border-secondary/40"
            )}
          >
            {tb("exploreBrand")}
            <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
              →
            </span>
          </span>
        </div>
      </div>
    </Link>
  );
}
