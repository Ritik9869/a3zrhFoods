"use client";

import { Button } from "@/components/common/Button";
import { useEnquiry } from "@/context/EnquiryContext";
import { Link } from "@/i18n/navigation";
import { t } from "@/lib/utils";
import type { Product } from "@/types";
import type { Locale } from "@/types";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";

const PLACEHOLDER = "/images/placeholder-product.svg";

type Props = {
  product: Product;
  locale: Locale;
};

export function ProductCard({ product, locale }: Props) {
  const tProducts = useTranslations("products");
  const { openProduct } = useEnquiry();
  const [imgSrc, setImgSrc] = useState(product.images[0] || PLACEHOLDER);
  const name = t(product.name, locale);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-surface shadow-card transition-shadow hover:shadow-cardHover">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-surface-muted"
      >
        <Image
          src={imgSrc}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          onError={() => setImgSrc(PLACEHOLDER)}
        />
        {product.featured ? (
          <span className="absolute left-3 top-3 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-white">
            {tProducts("sortFeatured")}
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-lg font-semibold leading-snug text-[rgb(var(--color-text))]">
          <Link href={`/products/${product.slug}`} className="hover:text-primary">
            {name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-muted">
          {t(product.shortDescription, locale)}
        </p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Link href={`/products/${product.slug}`} className="flex-1">
            <Button variant="outline" size="sm" className="w-full">
              {tProducts("viewDetails")}
            </Button>
          </Link>
          {product.enquiryEnabled ? (
            <Button
              size="sm"
              className="flex-1"
              onClick={() => openProduct(product.slug, name)}
            >
              {tProducts("getQuote")}
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  );
}
