"use client";

import { cn, t } from "@/lib/utils";
import type { BrandedCategory } from "@/types/branded";
import type { Locale } from "@/types";
import Image from "next/image";
import { useState } from "react";

type Props = {
  category: BrandedCategory;
  locale: Locale;
  className?: string;
};

export function CategoryImage({ category, locale, className }: Props) {
  const [imgError, setImgError] = useState(false);
  const name = t(category.name, locale);
  const from = category.gradientFrom ?? "#1B2D4F";
  const to = category.gradientTo ?? "#ED7D26";

  if (category.image && !imgError) {
    return (
      <div className={cn("relative h-full w-full overflow-hidden", className)}>
        <Image
          src={category.image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width:768px) 100vw, 33vw"
          onError={() => setImgError(true)}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden
        />
      </div>
    );
  }

  return (
    <div
      className={cn("relative flex h-full w-full flex-col items-center justify-center p-6", className)}
      style={{ background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)` }}
      role="img"
      aria-label={name}
    >
      <span className="text-center text-lg font-bold text-white drop-shadow-sm md:text-xl">
        {name}
      </span>
      {category.shortDescription ? (
        <span className="mt-2 line-clamp-2 text-center text-xs text-white/80">
          {t(category.shortDescription, locale)}
        </span>
      ) : null}
    </div>
  );
}
