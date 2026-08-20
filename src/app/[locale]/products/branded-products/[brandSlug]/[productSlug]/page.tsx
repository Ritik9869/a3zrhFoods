import {
  AddToEnquiryButton,
  GetBestPriceButton,
} from "@/components/branded/AddToEnquiryButton";
import { BrandLogo } from "@/components/branded/BrandLogo";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { Container } from "@/components/common/Container";
import type { AppLocale } from "@/i18n/config";
import {
  getBrandedCategoryName,
  getBrandedProductName,
  getBrandedProductWithBrand,
} from "@/lib/branded-catalog";
import { getWhatsAppUrl, t } from "@/lib/utils";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ProductImage } from "@/components/common/ProductImage";

type Props = {
  params: Promise<{ locale: AppLocale; brandSlug: string; productSlug: string }>;
};

export async function generateStaticParams() {
  const { brandedProducts } = await import("../../../../../../../data/branded-products");
  const { brands } = await import("../../../../../../../data/brands");
  const { locales } = await import("@/i18n/config");
  return brandedProducts.flatMap((p) => {
    const brand = brands.find((b) => b.id === p.brandId);
    if (!brand) return [];
    return locales.map((locale) => ({
      locale,
      brandSlug: brand.slug,
      productSlug: p.slug,
    }));
  });
}

export async function generateMetadata({ params }: Props) {
  const { locale, brandSlug, productSlug } = await params;
  const data = getBrandedProductWithBrand(brandSlug, productSlug);
  if (!data) return {};
  const name = getBrandedProductName(data.product, locale);
  const tb = await getTranslations({ locale, namespace: "brandedProducts" });
  return {
    title: tb("productMetaTitle", { product: name, brand: data.brand.name }),
    description: data.product.shortDescription
      ? t(data.product.shortDescription, locale)
      : tb("subtitle"),
  };
}

export default async function BrandedProductDetailPage({ params }: Props) {
  const { locale, brandSlug, productSlug } = await params;
  setRequestLocale(locale);
  const data = getBrandedProductWithBrand(brandSlug, productSlug);
  if (!data) notFound();

  const { brand, product } = data;
  const tb = await getTranslations({ locale, namespace: "brandedProducts" });
  const tw = await getTranslations({ locale, namespace: "whatsapp" });
  const name = getBrandedProductName(product, locale);
  const category = getBrandedCategoryName(product.categoryId, locale);
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918076025075";
  const whatsappUrl = getWhatsAppUrl(
    whatsappNumber,
    tw("brandedProductMessage", { product: name, brand: brand.name })
  );

  return (
    <Container className="py-8">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: tb("title"), href: "/products/branded-products" },
          { label: brand.name, href: `/products/branded-products/${brand.slug}` },
          { label: name },
        ]}
      />

      <div className="mt-8 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-surface-muted">
          <ProductImage
            image={{ src: product.images[0], alt: `${brand.name} ${name}` }}
            brandName={brand.name}
            category={category}
            priority
            sizes="(max-width:1024px) 100vw, 50vw"
          />
        </div>

        <div>
          <div className="flex items-center gap-4">
            <BrandLogo brand={brand} size="sm" />
            <p className="text-sm font-medium uppercase tracking-wide text-muted">{brand.name}</p>
          </div>
          <h1 className="mt-2 font-serif text-3xl font-bold text-primary">{name}</h1>
          <p className="mt-2 text-lg font-medium text-accent">{tb("priceOnRequest")}</p>
          <p className="mt-1 text-sm text-muted">{tb("bestPriceAvailable")}</p>

          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex gap-2">
              <dt className="font-medium text-muted">{tb("brand")}:</dt>
              <dd>{brand.name}</dd>
            </div>
            <div className="flex gap-2">
              <dt className="font-medium text-muted">{tb("category")}:</dt>
              <dd>{category}</dd>
            </div>
            {product.packSize ? (
              <div className="flex gap-2">
                <dt className="font-medium text-muted">{tb("packSize")}:</dt>
                <dd>{product.packSize}</dd>
              </div>
            ) : null}
            <div className="flex gap-2">
              <dt className="font-medium text-muted">{tb("availability")}:</dt>
              <dd>{tb("availableForEnquiry")}</dd>
            </div>
          </dl>

          {product.description ? (
            <p className="mt-6 text-sm leading-relaxed text-muted">
              {t(product.description, locale)}
            </p>
          ) : null}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <GetBestPriceButton product={product} brand={brand} locale={locale} />
            <AddToEnquiryButton product={product} brand={brand} locale={locale} variant="outline" />
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-md border border-border bg-surface px-6 py-3 text-base font-medium hover:bg-surface-muted"
            >
              {tb("whatsappEnquiry")}
            </a>
          </div>
        </div>
      </div>
    </Container>
  );
}
