"use client";

import { AddToEnquiryButton } from "@/components/branded/AddToEnquiryButton";
import { ProductImage } from "@/components/common/ProductImage";
import { Link } from "@/i18n/navigation";
import type { Brand, BrandedProduct } from "@/types/branded";
import type { Locale } from "@/types";
import { getBrandedCategoryName, getBrandedProductName } from "@/lib/branded-catalog";
import { useTranslations } from "next-intl";

type Props = {
  product: BrandedProduct;
  brand: Brand;
  locale: Locale;
};

export function BrandedProductCard({ product, brand, locale }: Props) {
  const tb = useTranslations("brandedProducts");
  const name = getBrandedProductName(product, locale);
  const category = getBrandedCategoryName(product.categoryId, locale);
  const href = `/products/branded-products/${brand.slug}/${product.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary/20 hover:shadow-cardHover">
      <Link href={href} className="relative block aspect-[4/5] overflow-hidden bg-surface-muted">
        <ProductImage
          image={{ src: product.images[0], alt: `${brand.name} ${name}` }}
          brandName={brand.name}
          category={category}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        {product.comingSoon ? (
          <span className="absolute left-2 top-2 rounded bg-gold/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">
            {tb("comingSoon")}
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-secondary">{brand.name}</p>
        <h3 className="mt-1 font-semibold leading-snug text-primary">
          <Link href={href} className="hover:text-secondary">
            {name}
          </Link>
        </h3>
        <p className="mt-1 text-sm text-muted">{category}</p>
        {product.packSize ? (
          <p className="mt-1 text-xs text-muted">{product.packSize}</p>
        ) : null}
        <p className="mt-2 text-sm font-semibold text-accent">{tb("priceOnRequest")}</p>
        <div className="mt-auto flex flex-col gap-2 pt-4">
          <Link
            href={href}
            className="text-center text-sm font-semibold text-primary hover:text-secondary"
          >
            {tb("viewDetails")} →
          </Link>
          <AddToEnquiryButton product={product} brand={brand} locale={locale} size="sm" />
        </div>
      </div>
    </article>
  );
}
