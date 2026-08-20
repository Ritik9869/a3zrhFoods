import { CTASection } from "@/components/common/CTASection";
import { Container, SectionHeading } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { TrustHighlights } from "@/components/home/TrustHighlights";
import {
  aboutContent,
  companyMission,
  companyVision,
  companyValues,
} from "../../../../data/company";
import type { AppLocale } from "@/i18n/config";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { t as translate } from "@/lib/utils";
import Image from "next/image";

type Props = { params: Promise<{ locale: AppLocale }> };

export async function generateMetadata({ params }: { params: Promise<{ locale: AppLocale }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title"), description: translate(aboutContent.intro, locale) };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });

  return (
    <div className="page-enter">
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={translate(aboutContent.intro, locale)}
        primaryCta={{ label: t("cta"), href: "/products/branded-products" }}
        secondaryCta={{ label: t("contactCta"), href: "/contact" }}
        image="/images/categories/other-fmcg.svg"
        imageAlt="A3ZRH foods and institution export catalogue"
      />

      <section className="section-padding bg-surface">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border shadow-floating">
              <Image
                src="/images/branded/classic-rice.webp"
                alt="Premium Indian grocery products"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="eyebrow-serif text-primary/60">{t("whoWeAre")}</p>
              <h2 className="heading-editorial mt-4 text-3xl text-primary md:text-4xl">{t("storyTitle")}</h2>
              <p className="mt-5 leading-relaxed text-muted">{translate(aboutContent.whoWeAre, locale)}</p>
              <p className="mt-4 leading-relaxed text-muted">{translate(aboutContent.whatWeOffer, locale)}</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-padding section-muted">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            <ScrollReveal>
              <div className="card-premium h-full p-8 md:p-10">
                <p className="eyebrow">{t("missionLabel")}</p>
                <h2 className="heading-editorial mt-4 text-2xl text-primary md:text-3xl">{t("missionLabel")}</h2>
                <p className="mt-5 leading-relaxed text-muted">{translate(companyMission, locale)}</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <div className="card-premium h-full p-8 md:p-10">
                <p className="eyebrow">{t("visionLabel")}</p>
                <h2 className="heading-editorial mt-4 text-2xl text-primary md:text-3xl">{t("visionLabel")}</h2>
                <p className="mt-5 leading-relaxed text-muted">{translate(companyVision, locale)}</p>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="section-padding bg-surface">
        <Container>
          <SectionHeading eyebrow={t("valuesEyebrow")} title={t("valuesTitle")} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyValues.map((value, i) => (
              <ScrollReveal key={value.id} delay={i * 70}>
                <div className="card-premium h-full p-6">
                  <h3 className="text-lg font-bold text-primary">{translate(value.title, locale)}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {translate(value.description, locale)}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <TrustHighlights locale={locale} />

      <CTASection
        eyebrow={t("ctaEyebrow")}
        title={t("ctaTitle")}
        subtitle={translate(aboutContent.whyUs, locale)}
        primaryLabel={t("cta")}
        primaryHref="/products/branded-products"
        secondaryLabel={t("contactCta")}
        secondaryHref="/contact"
      />
    </div>
  );
}
