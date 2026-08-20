import { Container, SectionHeading } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ProductCard } from "@/components/catalog/ProductCard";
import { searchProducts } from "@/lib/catalog";
import type { AppLocale } from "@/i18n/config";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

type Props = {
  params: Promise<{ locale: AppLocale }>;
  searchParams: Promise<{ q?: string }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: AppLocale }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "search" });
  return { title: t("title"), description: t("placeholder") };
}

export default async function SearchPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { q = "" } = await searchParams;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "search" });
  const tProducts = await getTranslations({ locale, namespace: "products" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const results = q.trim() ? searchProducts(q, locale) : [];

  return (
    <>
      <PageHero title={t("title")} subtitle={t("placeholder")} align="center" />

      <Container className="section-padding">
        <Breadcrumbs items={[{ label: tCommon("breadcrumbHome"), href: "/" }, { label: t("title") }]} />
        <SectionHeading title={t("title")} align="left" />

      <form method="get" className="mb-8 max-w-xl">
        <label htmlFor="search-q" className="sr-only">{t("placeholder")}</label>
        <div className="flex gap-2">
          <input
            id="search-q"
            name="q"
            type="search"
            defaultValue={q}
            placeholder={t("placeholder")}
            className="flex-1 rounded-md border border-border px-3 py-2 text-sm"
          />
          <button
            type="submit"
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark"
          >
            {t("title")}
          </button>
        </div>
      </form>

      {q.trim() ? (
        <>
          <p className="mb-6 text-sm text-muted">{tProducts("productsFound", { count: results.length })}</p>
          {results.length === 0 ? (
            <div className="rounded-lg border border-border bg-surface p-8 text-center">
              <p className="text-muted">{tProducts("noProducts")}</p>
              <Link href="/search" className="mt-4 inline-block text-sm text-primary hover:underline">
                {tProducts("clearSearch")}
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} locale={locale} />
              ))}
            </div>
          )}
        </>
      ) : (
        <p className="text-muted">{t("placeholder")}</p>
      )}
    </Container>
    </>
  );
}
