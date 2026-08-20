"use client";

import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { CTASection } from "@/components/common/CTASection";
import { GalleryClient } from "@/components/gallery/GalleryClient";
import { galleryCategories, getGalleryItems, type GalleryCategory } from "../../../data/gallery";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";

export function GalleryPageClient() {
  const t = useTranslations("gallery");
  const [category, setCategory] = useState<GalleryCategory>("all");

  const items = useMemo(() => getGalleryItems(category), [category]);
  const visibleCategories = galleryCategories.filter(
    (c) => c.id === "all" || getGalleryItems(c.id).length > 0
  );

  return (
    <div className="page-enter">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        align="center"
      />

      <Container className="section-padding">
        <div className="mb-10 flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {visibleCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={cn(
                "shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-all",
                category === cat.id
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-surface text-primary hover:border-primary/30"
              )}
            >
              {t(`category.${cat.id}`)}
            </button>
          ))}
        </div>

        <GalleryClient items={items} />
      </Container>

      <CTASection
        eyebrow={t("ctaEyebrow")}
        title={t("ctaTitle")}
        subtitle={t("ctaSub")}
        primaryLabel={t("ctaPrimary")}
        primaryHref="/contact"
        secondaryLabel={t("ctaSecondary")}
        secondaryHref="/products/branded-products"
      />
    </div>
  );
}
