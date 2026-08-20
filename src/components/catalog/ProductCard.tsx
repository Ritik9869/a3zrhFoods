"use client";

import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/common/Button";
import { Link } from "@/i18n/navigation";
import { useEnquiry } from "@/context/EnquiryContext";
import type { Product } from "@/types";
import type { Locale } from "@/types";
import { getProductName } from "@/lib/catalog";
import { useTranslations } from "next-intl";

export function ProductCard({
  product,
  locale,
}: {
  product: Product;
  locale: Locale;
  priority?: boolean;
}) {
  const t = useTranslations("products");
  const { openProduct } = useEnquiry();
  const name = getProductName(product, locale);
  const [imgSrc, setImgSrc] = useState(product.images[0] || "/images/placeholder-product.svg");

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-orange/40 hover:shadow-floating">
      <Link href={`/products/${product.slug}`} className="relative block aspect-square overflow-hidden bg-surface-muted">
        <Image
          src={imgSrc}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-108"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          onError={() => setImgSrc("/images/placeholder-product.svg")}
        />
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
          <span className="rounded-md bg-primary/85 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
            {product.categorySlug.replace(/-/g, " ")}
          </span>
        </div>
        <span className="absolute top-2.5 right-2.5 rounded-md bg-surface/90 px-2 py-0.5 text-[10px] font-bold text-orange border border-orange/30 backdrop-blur-sm">
          Bulk Sourcing
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-bold text-base leading-snug text-primary group-hover:text-orange transition-colors line-clamp-1">
            {name}
          </h3>
        </Link>
        <p className="mt-1.5 flex-1 text-xs text-muted line-clamp-2 leading-relaxed">
          {product.shortDescription[locale] || product.shortDescription.en}
        </p>

        <div className="mt-4 pt-3 border-t border-border flex items-center justify-between gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center justify-center rounded-lg border border-border px-3 py-1.5 text-xs font-semibold text-primary hover:bg-surface-muted transition-colors"
          >
            {t("viewDetails")}
          </Link>
          {product.enquiryEnabled ? (
            <Button
              size="sm"
              onClick={() => openProduct(product.slug, name)}
              className="rounded-lg text-xs font-semibold"
            >
              {t("getQuote")}
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
