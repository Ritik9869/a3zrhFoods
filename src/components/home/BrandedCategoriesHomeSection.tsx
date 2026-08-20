import { BrandedCategoryCard } from "@/components/branded/BrandedCategoryCard";
import { Container, SectionHeading } from "@/components/common/Container";
import { Link } from "@/i18n/navigation";
import { getFeaturedBrandedCategories } from "@/lib/branded-catalog";
import type { Locale } from "@/types";
import { getTranslations } from "next-intl/server";

export async function BrandedCategoriesHomeSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home" });
  const tb = await getTranslations({ locale, namespace: "brandedProducts" });
  const featured = getFeaturedBrandedCategories(8);

  return (
    <section className="section-padding section-muted">
      <Container>
        <SectionHeading
          eyebrow={t("categoriesEyebrow")}
          title={t("categoriesTitle")}
          subtitle={t("categoriesSub")}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((category) => (
            <BrandedCategoryCard key={category.id} category={category} locale={locale} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/products/branded-products" className="link-arrow text-base">
            {tb("exploreAllCategories")}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
