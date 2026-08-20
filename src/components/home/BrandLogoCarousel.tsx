"use client";

import { BrandLogoImage } from "@/components/branded/BrandLogoImage";
import { Container } from "@/components/common/Container";
import type { Brand } from "@/types/branded";
import { useTranslations } from "next-intl";

type Props = {
  brands: Brand[];
};

export function BrandLogoCarousel({ brands }: Props) {
  const t = useTranslations("home");

  if (brands.length === 0) return null;

  const track = [...brands, ...brands];

  return (
    <section className="overflow-hidden border-y border-border bg-surface py-14 md:py-20">
      <Container className="mb-12 text-center">
        <p className="eyebrow-serif text-primary/60">{t("brandsExportEyebrow")}</p>
        <h2 className="heading-editorial mt-4 text-3xl text-primary md:text-4xl">
          {t("brandsExportTitle")}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted">{t("brandsExportSub")}</p>
      </Container>

      <Container className="mb-12 hidden motion-reduce:grid motion-reduce:grid-cols-2 motion-reduce:gap-6 motion-reduce:sm:grid-cols-3 motion-reduce:lg:grid-cols-6">
        {brands.map((brand) => (
          <div key={brand.id} className="flex justify-center">
            <BrandLogoImage brand={brand} maxHeight={52} />
          </div>
        ))}
      </Container>

      <div
        className="relative w-full overflow-hidden motion-reduce:hidden"
        aria-label={t("brandsExportTitle")}
      >
        <div className="animate-brand-marquee flex w-max items-center">
          {track.map((brand, i) => (
            <BrandLogoImage key={`${brand.id}-${i}`} brand={brand} maxHeight={60} />
          ))}
        </div>
      </div>
    </section>
  );
}
