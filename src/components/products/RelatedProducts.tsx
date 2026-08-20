import { Container, SectionHeading } from "@/components/common/Container";
import { ProductGrid } from "@/components/products/ProductGrid";
import { getRelatedProducts } from "../../../data/products";
import type { Product, Locale } from "@/types";
import { getTranslations } from "next-intl/server";

type Props = {
  product: Product;
  locale: Locale;
};

export async function RelatedProducts({ product, locale }: Props) {
  const related = getRelatedProducts(product);
  const t = await getTranslations("productDetail");

  if (related.length === 0) return null;

  return (
    <section className="section-padding section-muted">
      <Container>
        <SectionHeading title={t("related")} align="left" />
        <ProductGrid products={related} locale={locale} columns={4} />
      </Container>
    </section>
  );
}
