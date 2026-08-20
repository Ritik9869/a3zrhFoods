import { BrandedProductCard } from "@/components/branded/BrandedProductCard";
import { Container, SectionHeading } from "@/components/common/Container";
import { getBrandById, getFeaturedBrandedProducts } from "@/lib/branded-catalog";
import type { Locale } from "@/types";
import { getTranslations } from "next-intl/server";

export async function FeaturedBrandedHomeSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home" });
  const products = getFeaturedBrandedProducts().slice(0, 8);

  if (products.length === 0) return null;

  return (
    <section className="section-padding bg-surface">
      <Container>
        <SectionHeading
          eyebrow={t("featuredEyebrow")}
          title={t("featuredBrandedTitle")}
          subtitle={t("featuredBrandedSub")}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => {
            const brand = getBrandById(product.brandId);
            if (!brand) return null;
            return (
              <BrandedProductCard key={product.id} product={product} brand={brand} locale={locale} />
            );
          })}
        </div>
      </Container>
    </section>
  );
}
