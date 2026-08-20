import { BrandLogoCarousel } from "@/components/home/BrandLogoCarousel";
import { BrandedProductsHomeSection } from "@/components/home/BrandedProductsHomeSection";
import { EnquiryCta } from "@/components/home/EnquiryCta";
import { FeaturedBrandedHomeSection } from "@/components/home/FeaturedBrandedHomeSection";
import { GlobalExportSection } from "@/components/home/GlobalExportSection";
import { HeroSection } from "@/components/home/HeroSection";
import { NonBrandedHomeSection } from "@/components/home/NonBrandedHomeSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { StatsSection } from "@/components/home/StatsSection";
import { TrustHighlights } from "@/components/home/TrustHighlights";
import { WhatWeDoSection } from "@/components/home/WhatWeDoSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { getCarouselBrands } from "../../../data/brands";
import type { AppLocale } from "@/i18n/config";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: AppLocale }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const carouselBrands = getCarouselBrands(24);

  return (
    <div className="page-enter">
      <HeroSection />
      <StatsSection />
      <TrustHighlights locale={locale} />
      
      {/* 1. NON-BRANDED BULK & OEM EXPORT SECTION FIRST */}
      <NonBrandedHomeSection locale={locale} />
      
      <WhatWeDoSection />
      
      {/* 2. BRANDED FMCG SECTION */}
      <BrandLogoCarousel brands={carouselBrands} />
      <BrandedProductsHomeSection locale={locale} />
      <FeaturedBrandedHomeSection locale={locale} />
      
      <WhyChooseUsSection locale={locale} />
      <ProcessSection />
      <GlobalExportSection />
      <EnquiryCta />
    </div>
  );
}
