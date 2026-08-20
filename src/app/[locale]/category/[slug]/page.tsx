import { notFound } from "next/navigation";
import { Container, SectionHeading } from "@/components/common/Container";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ProductCard } from "@/components/catalog/ProductCard";
import { CategoryCard } from "@/components/catalog/CategoryCard";
import {
  getCategoryBySlug,
  getCategoryName,
  getProductsByCategory,
} from "@/lib/catalog";
import { getSubcategories } from "../../../../../data/categories";
import type { AppLocale } from "@/i18n/config";
import { locales } from "@/i18n/config";
import { categories } from "../../../../../data/categories";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: AppLocale; slug: string }>;
};

export function generateStaticParams() {
  return categories.flatMap((category) =>
    locales.map((locale) => ({
      locale,
      slug: category.slug,
    }))
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return {
    title: getCategoryName(category, locale),
    description: category.description[locale] || category.description.en,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const t = await getTranslations({ locale, namespace: "products" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const subcategories = getSubcategories(slug);
  const categoryProducts = getProductsByCategory(slug);
  const name = getCategoryName(category, locale);

  return (
    <Container className="section-padding">
      <Breadcrumbs
        items={[
          { label: tCommon("breadcrumbHome"), href: "/" },
          { label: tCommon("breadcrumbProducts"), href: "/products" },
          { label: name },
        ]}
      />
      <SectionHeading
        title={name}
        subtitle={category.shortDescription[locale] || category.shortDescription.en}
        align="left"
      />
      <p className="mb-10 max-w-3xl leading-relaxed text-muted">
        {category.description[locale] || category.description.en}
      </p>

      {subcategories.length > 0 ? (
        <section className="mb-12">
          <h2 className="mb-6 text-lg font-semibold">{t("filterSubcategory")}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {subcategories.map((sub) => (
              <CategoryCard key={sub.id} category={sub} locale={locale} />
            ))}
          </div>
        </section>
      ) : null}

      <section>
        <p className="mb-6 text-sm text-muted">{t("productsFound", { count: categoryProducts.length })}</p>
        {categoryProducts.length === 0 ? (
          <p className="rounded-lg border border-border bg-surface p-8 text-center text-muted">{t("noProducts")}</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categoryProducts.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        )}
      </section>
    </Container>
  );
}
