import { CTASection } from "@/components/common/CTASection";
import { BrandLogoCarousel } from "@/components/home/BrandLogoCarousel";
import { EnquiryPlatformShowcase } from "@/components/why/EnquiryPlatformShowcase";
import { WhyA3zhHero } from "@/components/why/WhyA3zhHero";
import { WhyDifferentiatorsGrid } from "@/components/why/WhyDifferentiatorsGrid";
import { WhyProcessTimeline } from "@/components/why/WhyProcessTimeline";
import { WhyTrustCards } from "@/components/why/WhyTrustCards";
import { getCarouselBrands } from "../../../../data/brands";
import type { AppLocale } from "@/i18n/config";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: AppLocale }> };

export async function generateMetadata({ params }: { params: Promise<{ locale: AppLocale }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "whyA3zh" });
  return { title: t("title"), description: t("heroSubtitle") };
}

export default async function WhyA3zhPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "whyA3zh" });
  const carouselBrands = getCarouselBrands(34);

  return (
    <div className="page-enter">
      <WhyA3zhHero />
      <BrandLogoCarousel brands={carouselBrands} />
      <WhyDifferentiatorsGrid locale={locale} />
      <WhyTrustCards locale={locale} />
      <WhyProcessTimeline locale={locale} />
      <EnquiryPlatformShowcase />
      <CTASection
        eyebrow={t("ctaEyebrow")}
        title={t("ctaTitle")}
        subtitle={t("ctaSub")}
        primaryLabel={t("primaryCta")}
        primaryHref="/contact"
        secondaryLabel={t("secondaryCta")}
        secondaryHref="/products/branded-products"
        dark={false}
        className="section-cream"
      />
    </div>
  );
}
