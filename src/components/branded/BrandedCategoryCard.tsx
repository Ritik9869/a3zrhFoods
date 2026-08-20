"use client";

import { CategoryImage } from "@/components/common/CategoryImage";
import { Link } from "@/i18n/navigation";
import {
  countBrandsInBrandedCategory,
  countProductsInBrandedCategory,
  getBrandedCategoryName,
} from "@/lib/branded-catalog";
import { cn, t } from "@/lib/utils";
import type { BrandedCategory } from "@/types/branded";
import type { Locale } from "@/types";
import { useTranslations } from "next-intl";

type Props = {
  category: BrandedCategory;
  locale: Locale;
  className?: string;
};

export function BrandedCategoryCard({ category, locale, className }: Props) {
  const tb = useTranslations("brandedProducts");
  const name = getBrandedCategoryName(category.slug, locale);
  const description = category.shortDescription
    ? t(category.shortDescription, locale)
    : "";
  const productCount = countProductsInBrandedCategory(category.slug);
  const brandCount = countBrandsInBrandedCategory(category.slug);

  const countLabel =
    productCount > 0
      ? tb("productCount", { count: productCount })
      : brandCount > 0
        ? tb("brandCount", { count: brandCount })
        : tb("exploreProducts");

  return (
    <Link
      href={`/products/branded-products?category=${category.slug}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-[18px] border border-[rgba(11,31,51,0.10)] bg-surface shadow-[0_8px_30px_rgba(11,31,51,0.06)] transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary/40 hover:shadow-[0_12px_40px_rgba(11,31,51,0.10)]",
        className
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <CategoryImage category={category} locale={locale} className="h-full" />
        <div
          className="pointer-events-none absolute inset-0 flex items-end justify-end p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-primary shadow-sm transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-primary transition-colors group-hover:text-secondary">
          {name}
        </h3>
        {description ? (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{description}</p>
        ) : null}
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-xs font-semibold uppercase tracking-wide text-accent">
            {countLabel}
          </span>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-secondary transition-transform duration-300 group-hover:translate-x-1">
            {tb("exploreCategory")}
            <span aria-hidden>→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
