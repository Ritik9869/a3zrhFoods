"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

export type ProductImageMeta = {
  src: string;
  alt: string;
  source?: string;
  temporary?: boolean;
};

type Props = {
  image: ProductImageMeta | string;
  alt?: string;
  className?: string;
  fill?: boolean;
  sizes?: string;
  priority?: boolean;
  category?: string;
  brandName?: string;
};

export function ProductImage({
  image,
  alt,
  className,
  fill = true,
  sizes = "(max-width:768px) 50vw, 25vw",
  priority = false,
  category,
  brandName,
}: Props) {
  const [error, setError] = useState(false);
  const meta: ProductImageMeta =
    typeof image === "string" ? { src: image, alt: alt ?? "Product" } : image;
  const label = meta.alt || alt || "Product";

  if (error) {
    return (
      <div
        className={cn(
          "flex flex-col items-center justify-center bg-gradient-to-br from-surface-muted to-surface p-4 text-center",
          className
        )}
      >
        {brandName ? (
          <span className="text-xs font-bold uppercase tracking-wider text-secondary">
            {brandName}
          </span>
        ) : null}
        <span className="mt-2 text-sm font-medium text-muted">{category ?? label}</span>
        <span className="mt-1 text-[10px] uppercase tracking-wide text-muted/70">
          Image coming soon
        </span>
      </div>
    );
  }

  return (
    <Image
      src={meta.src}
      alt={label}
      fill={fill}
      sizes={sizes}
      priority={priority}
      className={cn("object-contain p-3", className)}
      onError={() => setError(true)}
    />
  );
}
