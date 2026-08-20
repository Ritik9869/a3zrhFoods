import { CatalogClient } from "@/components/catalog/CatalogClient";
import { PageHero } from "@/components/common/PageHero";
import { categories, products } from "@/lib/catalog";
import type { AppLocale } from "@/i18n/config";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: AppLocale }>;
  searchParams: Promise<{ category?: string; q?: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: AppLocale }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "products" });
  return {
    title: `${t("title")} | Non-Branded Bulk Export & Private Label`,
    description: t("subtitle"),
  };
}

export default async function ProductsPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const sp = await searchParams;
  setRequestLocale(locale);
  const total = products.length;

  return (
    <div className="page-enter">
      <PageHero
        eyebrow="Non-Branded Sourcing & Private Label"
        title="Non-Branded Export Product Catalogue"
        subtitle={`Browse our 11 core bulk export categories with ${total}+ verified Indian agricultural commodities, superfoods, spices, handicrafts, antiques and packaging.`}
        primaryCta={{ label: "Request Specifications & Quote", href: "/contact" }}
        secondaryCta={{ label: "View Branded FMCG Catalogue", href: "/products/branded-products" }}
        align="center"
      />
      <CatalogClient
        locale={locale}
        products={products}
        categories={categories}
        initialCategory={sp.category}
        initialQuery={sp.q}
      />
    </div>
  );
}
