import { BrandCard } from "@/components/branded/BrandCard";
import { BrandLogo } from "@/components/branded/BrandLogo";
import { BrandedProductCard } from "@/components/branded/BrandedProductCard";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import type { AppLocale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import {
  getBrandBySlug,
  getBrandedProductsByBrandId,
  getRelatedBrands,
  getSubBrands,
} from "@/lib/branded-catalog";
import { t } from "@/lib/utils";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ locale: AppLocale; brandSlug: string }> };

export async function generateStaticParams() {
  const { brands } = await import("../../../../../../data/brands");
  const { locales } = await import("@/i18n/config");
  return brands.flatMap((b) => locales.map((locale) => ({ locale, brandSlug: b.slug })));
}

export async function generateMetadata({ params }: Props) {
  const { locale, brandSlug } = await params;
  const brand = getBrandBySlug(brandSlug);
  if (!brand) return {};
  const tb = await getTranslations({ locale, namespace: "brandedProducts" });
  return {
    title: tb("brandMetaTitle", { brand: brand.name }),
    description: brand.shortDescription ? t(brand.shortDescription, locale) : tb("subtitle"),
  };
}

export default async function BrandDetailPage({ params }: Props) {
  const { locale, brandSlug } = await params;
  setRequestLocale(locale);
  const brand = getBrandBySlug(brandSlug);
  if (!brand) notFound();

  const tb = await getTranslations({ locale, namespace: "brandedProducts" });
  const products = getBrandedProductsByBrandId(brand.id);
  const subBrands = getSubBrands(brand.id);
  const related = getRelatedBrands(brand);

  return (
    <Container className="py-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: tb("title"), href: "/products/branded-products" },
          { label: brand.name },
        ]}
      />

      <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start">
        <BrandLogo brand={brand} size="lg" />
        <div>
          <h1 className="font-serif text-3xl font-bold text-primary">{brand.name}</h1>
          <p className="mt-2 max-w-2xl text-muted">
            {brand.shortDescription
              ? t(brand.shortDescription, locale)
              : tb("brandDefaultDesc", { brand: brand.name })}
          </p>
        </div>
      </div>

      {subBrands.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 font-serif text-xl font-semibold">{tb("subBrands")}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {subBrands.map((sb) => (
              <BrandCard key={sb.id} brand={sb} locale={locale} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-4 font-serif text-xl font-semibold">{tb("availableProducts")}</h2>
        {products.length === 0 ? (
          <div className="rounded-xl border border-border bg-surface p-8 text-center">
            <p className="text-muted">{tb("availableForEnquiry")}</p>
            <Link href="/enquiry" className="mt-4 inline-block">
              <Button>{tb("sendEnquiry")}</Button>
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => (
              <BrandedProductCard key={p.id} product={p} brand={brand} locale={locale} />
            ))}
          </div>
        )}
      </section>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 font-serif text-xl font-semibold">{tb("relatedBrands")}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((b) => (
              <BrandCard key={b.id} brand={b} locale={locale} />
            ))}
          </div>
        </section>
      )}

      <div className="mt-10 text-center">
        <Link href="/products/branded-products">
          <Button variant="outline">{tb("backToBranded")}</Button>
        </Link>
      </div>
    </Container>
  );
}
