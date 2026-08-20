import { Container, SectionHeading } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Link } from "@/i18n/navigation";
import { categories } from "../../../../data/categories";
import { products } from "../../../../data/products";
import { getCategoryName, getProductName } from "@/lib/catalog";
import type { AppLocale } from "@/i18n/config";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: AppLocale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "footer" });
  return { title: t("sitemap") };
}

const staticRoutes = [
  "/",
  "/why-a3zh",
  "/products",
  "/products/branded-products",
  "/contact",
  "/search",
  "/privacy-policy",
  "/terms-and-conditions",
  "/return-refund-policy",
  "/sitemap",
] as const;

export default async function HtmlSitemapPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "footer" });
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  const routeLabels: Record<string, string> = {
    "/": tNav("home"),
    "/why-a3zh": tNav("whyUs"),
    "/products": tNav("products"),
    "/products/branded-products": tNav("brandedProducts"),
    "/contact": tNav("contact"),
    "/search": tNav("search"),
    "/privacy-policy": t("privacy"),
    "/terms-and-conditions": t("terms"),
    "/return-refund-policy": t("returns"),
    "/sitemap": t("sitemap"),
  };

  return (
    <>
      <PageHero title={t("sitemap")} align="center" />

      <Container className="section-padding">
        <Breadcrumbs items={[{ label: tCommon("breadcrumbHome"), href: "/" }, { label: t("sitemap") }]} />
        <SectionHeading title={t("sitemap")} align="left" />

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        <section>
          <h2 className="font-semibold">{t("quickLinks")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {staticRoutes.map((route) => (
              <li key={route}>
                <Link href={route} className="text-primary hover:underline">
                  {routeLabels[route]}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-semibold">{t("products")}</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((category) => (
              <li key={category.id}>
                <Link href={`/category/${category.slug}`} className="text-primary hover:underline">
                  {getCategoryName(category, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="md:col-span-2 lg:col-span-1">
          <h2 className="font-semibold">{tNav("products")}</h2>
          <ul className="mt-4 max-h-96 space-y-2 overflow-y-auto text-sm">
            {products.map((product) => (
              <li key={product.id}>
                <Link href={`/products/${product.slug}`} className="text-primary hover:underline">
                  {getProductName(product, locale)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Container>
    </>
  );
}
