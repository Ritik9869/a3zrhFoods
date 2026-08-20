"use client";

import { cn } from "@/lib/utils";
import type { Brand } from "@/types/branded";
import Image from "next/image";
import { useState } from "react";

type Props = {
  brand: Brand;
  categoryLabel?: string;
  className?: string;
  variant?: "card" | "hero";
};

export function BrandImage({ brand, categoryLabel, className, variant = "card" }: Props) {
  const [logoError, setLogoError] = useState(false);

  const showLogo = brand.logo && !logoError;

  return (
    <div
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#FAFBFC] to-[#F0F3F6]",
        variant === "card" ? "aspect-[16/10]" : "aspect-[21/9]",
        className
      )}
    >
      {/* Subtle accent line */}
      <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-secondary/0 via-secondary/40 to-secondary/0" aria-hidden />

      {showLogo ? (
        <div className="relative h-[55%] w-[70%] max-h-24">
          <Image
            src={brand.logo!}
            alt={`${brand.name} logo`}
            fill
            className="object-contain object-center"
            sizes="(max-width:768px) 40vw, 200px"
            onError={() => setLogoError(true)}
          />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center px-6 text-center">
          <span className="text-lg font-extrabold uppercase tracking-[0.15em] text-primary md:text-xl">
            {brand.name}
          </span>
          {categoryLabel ? (
            <span className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-secondary">
              {categoryLabel}
            </span>
          ) : null}
        </div>
      )}
    </div>
  );
}
