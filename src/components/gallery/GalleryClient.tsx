"use client";

import { cn } from "@/lib/utils";
import type { GalleryItem } from "../../../data/gallery";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

type Props = {
  items: GalleryItem[];
  onSelect: (index: number) => void;
};

const spanClasses: Record<NonNullable<GalleryItem["span"]>, string> = {
  normal: "col-span-1 row-span-1",
  wide: "col-span-1 sm:col-span-2 row-span-1",
  tall: "col-span-1 row-span-2",
  hero: "col-span-1 sm:col-span-2 row-span-2",
};

export function GalleryGrid({ items, onSelect }: Props) {
  return (
    <div className="grid auto-rows-[180px] grid-cols-1 gap-4 sm:auto-rows-[200px] sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
      {items.map((item, index) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onSelect(index)}
          className={cn(
            "group relative overflow-hidden rounded-2xl border border-border bg-surface text-left shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:shadow-floating focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary",
            spanClasses[item.span || "normal"]
          )}
        >
          <Image
            src={item.image}
            alt={item.alt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width:768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
          <div className="absolute inset-x-0 bottom-0 p-4 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            <p className="text-sm font-bold text-white">{item.title}</p>
          </div>
        </button>
      ))}
    </div>
  );
}

export function Lightbox({
  items,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const item = items[index];

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKey);
    };
  }, [handleKey]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/95 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 rounded-lg p-2 text-white/80 hover:bg-white/10 hover:text-white"
        aria-label="Close gallery"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-2 top-1/2 -translate-y-1/2 rounded-lg p-3 text-white/80 hover:bg-white/10 md:left-6"
        aria-label="Previous image"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button
        type="button"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-3 text-white/80 hover:bg-white/10 md:right-6"
        aria-label="Next image"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
      <div
        className="relative max-h-[85vh] w-full max-w-5xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={item.image}
          alt={item.alt}
          className="mx-auto max-h-[80vh] w-auto max-w-full rounded-xl object-contain"
        />
        <p className="mt-4 text-center text-sm font-semibold text-white">{item.title}</p>
      </div>
    </div>
  );
}

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <GalleryGrid
        items={items}
        onSelect={setActiveIndex}
      />
      {activeIndex !== null ? (
        <Lightbox
          items={items}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onPrev={() => setActiveIndex((i) => (i === null ? 0 : (i - 1 + items.length) % items.length))}
          onNext={() => setActiveIndex((i) => (i === null ? 0 : (i + 1) % items.length))}
        />
      ) : null}
    </>
  );
}
