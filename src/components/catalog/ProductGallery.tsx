"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { cn } from "@/lib/utils";

const PLACEHOLDER = "/images/placeholder-product.svg";

export function ProductGallery({ images, alt }: { images: string[]; alt: string }) {
  const t = useTranslations("a11y");
  const [active, setActive] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const list = images.length ? images : [PLACEHOLDER];

  const currentSrc = failedImages[active] ? PLACEHOLDER : (list[active] || PLACEHOLDER);

  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-surface-muted">
        <Image
          src={currentSrc}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
          onError={() => setFailedImages((prev) => ({ ...prev, [active]: true }))}
        />
      </div>
      {list.length > 1 ? (
        <div className="mt-4 flex items-center gap-2" role="group" aria-label={t("productGallery")}>
          <button
            type="button"
            className="rounded-md border border-border px-2 py-1 text-sm hover:bg-surface-muted"
            aria-label={t("prevImage")}
            onClick={() => setActive((i) => (i === 0 ? list.length - 1 : i - 1))}
          >
            ‹
          </button>
          <div className="flex flex-1 gap-2 overflow-x-auto">
            {list.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "relative h-16 w-16 shrink-0 overflow-hidden rounded-md border-2",
                  i === active ? "border-primary" : "border-border"
                )}
                aria-label={`${t("zoomImage")} ${i + 1}`}
              >
                <Image
                  src={failedImages[i] ? PLACEHOLDER : src}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="64px"
                  onError={() => setFailedImages((prev) => ({ ...prev, [i]: true }))}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            className="rounded-md border border-border px-2 py-1 text-sm hover:bg-surface-muted"
            aria-label={t("nextImage")}
            onClick={() => setActive((i) => (i === list.length - 1 ? 0 : i + 1))}
          >
            ›
          </button>
        </div>
      ) : null}
    </div>
  );
}
