"use client";

import { BrandLogoPlaceholder } from "@/components/branded/BrandLogoPlaceholder";
import { cn } from "@/lib/utils";
import type { Brand } from "@/types/branded";
import Image from "next/image";
import { useState } from "react";

type Props = {
  brand: Brand;
  /** Normalized max height in px — width varies by aspect ratio */
  maxHeight?: number;
  className?: string;
  priority?: boolean;
};

/**
 * Displays a brand logo with consistent height and natural width.
 * Falls back to a neutral placeholder if the asset is missing.
 */
export function BrandLogoImage({ brand, maxHeight = 64, className, priority }: Props) {
  const [error, setError] = useState(false);

  if (!brand.logo || error) {
    return (
      <BrandLogoPlaceholder label={brand.name} maxHeight={maxHeight} className={className} />
    );
  }

  return (
    <div
      className={cn("flex shrink-0 items-center justify-center px-6 md:px-8", className)}
      style={{ height: maxHeight }}
    >
      <Image
        src={brand.logo}
        alt={`${brand.name} logo`}
        width={240}
        height={80}
        className="h-auto w-auto max-h-full object-contain"
        style={{ maxHeight }}
        onError={() => setError(true)}
        priority={priority}
      />
    </div>
  );
}
