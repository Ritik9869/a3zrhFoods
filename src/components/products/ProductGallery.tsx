"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";

const PLACEHOLDER = "/images/placeholder-product.svg";

type Props = {
  images: string[];
  alt: string;
};

export function ProductGallery({ images, alt }: Props) {
  const tA11y = useTranslations("a11y");
  const tCommon = useTranslations("common");
  const safeImages = images.length > 0 ? images : [PLACEHOLDER];
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failed, setFailed] = useState<Record<number, boolean>>({});

  const getSrc = (index: number) =>
    failed[index] ? PLACEHOLDER : safeImages[index];

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex((index + safeImages.length) % safeImages.length);
    },
    [safeImages.length]
  );

  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);
  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);

  useEffect(() => {
    if (!lightboxOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [lightboxOpen, goPrev, goNext]);

  return (
    <div aria-label={tA11y("productGallery")}>
      <button
        type="button"
        className="relative mb-4 aspect-square w-full overflow-hidden rounded-lg border border-border bg-surface-muted"
        onClick={() => setLightboxOpen(true)}
        aria-label={tA11y("zoomImage")}
      >
        <Image
          src={getSrc(activeIndex)}
          alt={`${alt} — ${activeIndex + 1}`}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
          priority
          onError={() => setFailed((f) => ({ ...f, [activeIndex]: true }))}
        />
      </button>

      {safeImages.length > 1 ? (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {safeImages.map((img, i) => (
            <button
              key={`${img}-${i}`}
              type="button"
              onClick={() => setActiveIndex(i)}
              className={cn(
                "relative h-16 w-16 shrink-0 overflow-hidden rounded-md border-2 transition-colors",
                i === activeIndex ? "border-primary" : "border-transparent hover:border-border"
              )}
              aria-label={`${alt} thumbnail ${i + 1}`}
              aria-current={i === activeIndex}
            >
              <Image
                src={failed[i] ? PLACEHOLDER : img}
                alt=""
                fill
                sizes="64px"
                className="object-cover"
                onError={() => setFailed((f) => ({ ...f, [i]: true }))}
              />
            </button>
          ))}
        </div>
      ) : null}

      {lightboxOpen ? (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={tA11y("productGallery")}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-md bg-white/10 p-2 text-white hover:bg-white/20"
            onClick={() => setLightboxOpen(false)}
            aria-label={tCommon("close")}
          >
            ✕
          </button>

          {safeImages.length > 1 ? (
            <>
              <button
                type="button"
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label={tA11y("prevImage")}
              >
                ‹
              </button>
              <button
                type="button"
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label={tA11y("nextImage")}
              >
                ›
              </button>
            </>
          ) : null}

          <div
            className="relative h-[min(80vh,40rem)] w-full max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={getSrc(activeIndex)}
              alt={`${alt} — ${activeIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
              onError={() => setFailed((f) => ({ ...f, [activeIndex]: true }))}
            />
          </div>

          {safeImages.length > 1 ? (
            <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/80">
              {activeIndex + 1} / {safeImages.length}
            </p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
