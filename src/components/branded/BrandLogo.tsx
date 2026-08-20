"use client";

import { BrandLogoImage } from "@/components/branded/BrandLogoImage";
import { cn } from "@/lib/utils";
import type { Brand } from "@/types/branded";

type Props = {
  brand: Brand;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const heights = { sm: 40, md: 56, lg: 72 };

export function BrandLogo({ brand, size = "md", className }: Props) {
  return (
    <div className={cn("inline-flex", className)}>
      <BrandLogoImage brand={brand} maxHeight={heights[size]} />
    </div>
  );
}
