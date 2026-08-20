import { BrandedCatalogClient } from "@/components/branded/BrandedCatalogClient";
import type { AppLocale } from "@/i18n/config";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: AppLocale }>;
  searchParams: Promise<{ q?: string; category?: string; brand?: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: AppLocale }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "brandedProducts" });
  return {
    title: t("metaTitle"),
    description: t("metaDescription"),
  };
}

export default async function BrandedProductsPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const sp = await searchParams;
  setRequestLocale(locale);

  return (
    <BrandedCatalogClient
      locale={locale}
      initialQuery={sp.q ?? ""}
      initialCategory={sp.category ?? ""}
      initialBrand={sp.brand ?? ""}
    />
  );
}
