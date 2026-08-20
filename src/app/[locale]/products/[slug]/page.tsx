import { notFound } from "next/navigation";
import { Container } from "@/components/common/Container";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ProductGallery } from "@/components/catalog/ProductGallery";
import { ProductCard } from "@/components/catalog/ProductCard";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import {
  getProductBySlug,
  getProductName,
  getRelatedProducts,
  getCategoryName,
  getCategoryBySlug,
} from "@/lib/catalog";
import { companyInfo } from "../../../../../data/company";
import { products } from "../../../../../data/products";
import type { AppLocale } from "@/i18n/config";
import { locales } from "@/i18n/config";
import { siteUrl } from "@/lib/site";
import { getWhatsAppUrl } from "@/lib/utils";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { t as translate } from "@/lib/utils";

type Props = {
  params: Promise<{ locale: AppLocale; slug: string }>;
};

export function generateStaticParams() {
  return products.flatMap((product) =>
    locales.map((locale) => ({ locale, slug: product.slug }))
  );
}

export async function generateMetadata({ params }: Props) {
  const { locale, slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};
  const name = getProductName(product, locale);
  return {
    title: name,
    description: product.shortDescription[locale] || product.shortDescription.en,
  };
}

export default async function ProductSlugPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const product = getProductBySlug(slug);
  if (!product) notFound();

  const t = await getTranslations({ locale, namespace: "productDetail" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tWhatsapp = await getTranslations({ locale, namespace: "whatsapp" });

  const name = getProductName(product, locale);
  const category = getCategoryBySlug(product.categorySlug);
  const related = getRelatedProducts(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description: product.description[locale] || product.description.en,
    image: product.images.map((img) => `${siteUrl}${img}`),
    sku: product.id,
    brand: { "@type": "Brand", name: companyInfo.name },
    category: category ? getCategoryName(category, locale) : product.categorySlug,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/PreOrder",
      priceCurrency: "INR",
      url: `${siteUrl}/${locale}/products/${product.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container className="section-padding">
        <Breadcrumbs
          items={[
            { label: tCommon("breadcrumbHome"), href: "/" },
            { label: tCommon("breadcrumbProducts"), href: "/products" },
            ...(category
              ? [{ label: getCategoryName(category, locale), href: `/category/${category.slug}` }]
              : []),
            { label: name },
          ]}
        />

        <div className="grid gap-10 lg:grid-cols-2">
          <ProductGallery images={product.images} alt={name} />

          <div>
            <h1 className="font-display text-3xl font-semibold">{name}</h1>
            <p className="mt-4 leading-relaxed text-muted">
              {product.description[locale] || product.description.en}
            </p>

            {product.features?.length ? (
              <div className="mt-6">
                <h2 className="font-semibold">{t("features")}</h2>
                <ul className="mt-2 list-inside list-disc text-sm text-muted">
                  {product.features.map((f, i) => (
                    <li key={i}>{translate(f, locale)}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-3">
              {product.enquiryEnabled ? (
                <a href="#enquiry" className="inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark">
                  {t("getQuote")}
                </a>
              ) : null}
              <a
                href={getWhatsAppUrl(companyInfo.whatsapp, tWhatsapp("productMessage", { product: name }))}
                className="inline-flex rounded-md border border-[#25D366] px-4 py-2 text-sm font-medium text-[#25D366] hover:bg-[#25D366]/5"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("chatWhatsApp")}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <section>
            <h2 className="font-display text-xl font-semibold">{t("specifications")}</h2>
            <dl className="mt-4 divide-y divide-border rounded-xl border border-border">
              {product.specifications.map((spec, i) => (
                <div key={i} className="grid grid-cols-2 gap-4 px-4 py-3 text-sm">
                  <dt className="font-medium">{translate(spec.label, locale)}</dt>
                  <dd className="text-muted">{translate(spec.value, locale)}</dd>
                </div>
              ))}
              {product.countryOfOrigin ? (
                <div className="grid grid-cols-2 gap-4 px-4 py-3 text-sm">
                  <dt className="font-medium">{t("origin")}</dt>
                  <dd className="text-muted">{translate(product.countryOfOrigin, locale)}</dd>
                </div>
              ) : null}
              {product.minimumOrderQuantity ? (
                <div className="grid grid-cols-2 gap-4 px-4 py-3 text-sm">
                  <dt className="font-medium">{t("moq")}</dt>
                  <dd className="text-muted">{translate(product.minimumOrderQuantity, locale)}</dd>
                </div>
              ) : null}
              {product.packaging ? (
                <div className="grid grid-cols-2 gap-4 px-4 py-3 text-sm">
                  <dt className="font-medium">{t("packaging")}</dt>
                  <dd className="text-muted">{translate(product.packaging, locale)}</dd>
                </div>
              ) : null}
            </dl>

            {product.applications?.length ? (
              <div className="mt-8">
                <h2 className="font-display text-xl font-semibold">{t("applications")}</h2>
                <ul className="mt-3 list-inside list-disc text-sm text-muted">
                  {product.applications.map((app, i) => (
                    <li key={i}>{translate(app, locale)}</li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>

          {product.enquiryEnabled ? (
            <section id="enquiry" className="rounded-xl border border-border bg-surface p-6 shadow-card">
              <h2 className="font-display text-xl font-semibold">{t("enquirySection")}</h2>
              <div className="mt-6">
                <EnquiryForm type="product" productSlug={product.slug} productName={name} />
              </div>
            </section>
          ) : null}
        </div>

        {related.length > 0 ? (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-semibold">{t("related")}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} locale={locale} />
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </>
  );
}
