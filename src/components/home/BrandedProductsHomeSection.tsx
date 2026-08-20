import { BrandCard } from "@/components/branded/BrandCard";
import { Container, SectionHeading } from "@/components/common/Container";
import { Link } from "@/i18n/navigation";
import { getFeaturedBrands } from "@/lib/branded-catalog";
import type { Locale } from "@/types";
import { getTranslations } from "next-intl/server";

export async function BrandedProductsHomeSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home" });
  const featured = getFeaturedBrands().slice(0, 8);

  return (
    <section className="section-padding bg-surface">
      <Container>
        <SectionHeading
          eyebrow={t("brandedEyebrow")}
          title={t("brandedTitle")}
          subtitle={t("brandedSub")}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((brand) => (
            <BrandCard key={brand.id} brand={brand} locale={locale} premium />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/brands"
            className="group inline-flex items-center gap-2 rounded-lg bg-primary px-8 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark"
          >
            {t("exploreAllBrands")}
            <span className="transition-transform group-hover:translate-x-1" aria-hidden>
              →
            </span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
