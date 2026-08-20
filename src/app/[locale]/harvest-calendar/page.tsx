import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { CTASection } from "@/components/common/CTASection";
import { HarvestCalendar } from "@/components/harvest/HarvestCalendar";
import type { AppLocale } from "@/i18n/config";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: AppLocale }> };

export async function generateMetadata({ params }: { params: Promise<{ locale: AppLocale }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "harvest" });
  return { title: t("title"), description: t("subtitle") };
}

export default async function HarvestCalendarPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "harvest" });

  return (
    <div className="page-enter">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
        primaryCta={{ label: t("ctaPrimary"), href: "/contact" }}
        secondaryCta={{ label: t("ctaSecondary"), href: "/products/branded-products" }}
        align="center"
      />

      <Container className="section-padding">
        <HarvestCalendar />
      </Container>

      <CTASection
        eyebrow={t("bottomEyebrow")}
        title={t("bottomTitle")}
        subtitle={t("bottomSub")}
        primaryLabel={t("ctaPrimary")}
        primaryHref="/contact"
      />
    </div>
  );
}
