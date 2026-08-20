import { Container } from "@/components/common/Container";
import { Link } from "@/i18n/navigation";
import { t } from "@/lib/utils";
import type { Locale } from "@/types";
import { categories } from "../../../data/categories";
import { getFeaturedProducts } from "../../../data/products";
import Image from "next/image";

type Props = {
  locale: Locale;
};

export function NonBrandedHomeSection({ locale }: Props) {
  const featuredCats = categories.slice(0, 11);
  const sampleProducts = getFeaturedProducts(8);

  return (
    <section className="section-padding bg-surface-muted/40 border-b border-border">
      <Container>
        {/* Header with B2B Sourcing Badges */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-orange mb-3">
            <span>Private Label</span>
            <span>•</span>
            <span>OEM Sourcing</span>
            <span>•</span>
            <span>Bulk Export</span>
          </div>
          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-primary">
            Non-Branded Bulk Product Range
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            Delivering the finest quality Indian agricultural commodities, spices, dry fruits, superfoods, handicrafts, antiques and eco-packaging with complete private label packaging and global export compliance.
          </p>
        </div>

        {/* 11 Categories Visual Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {featuredCats.map((cat, idx) => (
            <Link
              key={cat.id}
              href={`/products?category=${cat.slug}`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface p-4 transition-all duration-300 hover:-translate-y-1 hover:border-orange/50 hover:shadow-floating"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface-muted">
                <Image
                  src={cat.image}
                  alt={t(cat.name, locale)}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-108"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                />
                <span className="absolute left-2 top-2 rounded bg-primary/80 px-1.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                  #{idx + 1}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold text-primary group-hover:text-orange transition-colors">
                {t(cat.name, locale)}
              </h3>
              <p className="mt-1 text-xs text-muted line-clamp-2">
                {t(cat.shortDescription, locale)}
              </p>
              <span className="mt-3 text-[11px] font-semibold text-orange inline-flex items-center gap-1">
                View Products →
              </span>
            </Link>
          ))}
        </div>

        {/* Featured Non-Branded Products Showcase */}
        <div className="mt-16 rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:p-10 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-orange">
                Export Ready Commodities
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-serif text-primary mt-1">
                Featured Non-Branded Bulk Items
              </h3>
              <p className="text-sm text-muted mt-1">
                Direct farm & factory supply with verified export specifications and bulk packaging.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-orange transition-colors flex-shrink-0"
            >
              <span>Explore All 100+ Products</span>
              <span>→</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sampleProducts.map((prod) => (
              <div
                key={prod.id}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-surface-muted/30 p-4 transition-all hover:border-orange/40 hover:bg-surface hover:shadow-card"
              >
                <div>
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface">
                    <Image
                      src={prod.images[0] || "/images/placeholder-product.svg"}
                      alt={t(prod.name, locale)}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <span className="absolute top-2 right-2 rounded-full bg-surface/90 px-2 py-0.5 text-[10px] font-bold text-primary border border-border">
                      Bulk Export
                    </span>
                  </div>

                  <div className="mt-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-orange">
                      {prod.categorySlug.replace(/-/g, " ")}
                    </span>
                    <h4 className="text-base font-bold text-primary mt-0.5 line-clamp-1">
                      {t(prod.name, locale)}
                    </h4>
                    <p className="text-xs text-muted mt-1 line-clamp-2">
                      {t(prod.shortDescription, locale)}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between gap-2">
                  <Link
                    href={`/products/${prod.slug}`}
                    className="text-xs font-semibold text-muted hover:text-primary transition-colors"
                  >
                    Details
                  </Link>
                  <Link
                    href={`/contact?subject=${encodeURIComponent(`Quotation request for ${t(prod.name, locale)}`)}`}
                    className="rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-accent/90"
                  >
                    Request Quote
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Pillars of Bulk Export */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="h-10 w-10 rounded-xl bg-orange/10 flex items-center justify-center text-orange font-bold text-lg mb-3">
              1
            </div>
            <h4 className="font-bold text-primary text-sm">Private Label & OEM</h4>
            <p className="text-xs text-muted mt-1 leading-relaxed">
              Custom pouch packaging, jars, tins, kraft bags and bulk cartons branded with your logo and artwork.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-lg mb-3">
              2
            </div>
            <h4 className="font-bold text-primary text-sm">Strict Quality & Sorting</h4>
            <p className="text-xs text-muted mt-1 leading-relaxed">
              Hygienic processing, advanced sortex cleaning, moisture control and strict quality testing for global standards.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="h-10 w-10 rounded-xl bg-orange/10 flex items-center justify-center text-orange font-bold text-lg mb-3">
              3
            </div>
            <h4 className="font-bold text-primary text-sm">FCL / LCL Container Loading</h4>
            <p className="text-xs text-muted mt-1 leading-relaxed">
              Professional container stuffing, palletization, lashing & securing to prevent transit damage.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold text-lg mb-3">
              4
            </div>
            <h4 className="font-bold text-primary text-sm">Complete Export Compliance</h4>
            <p className="text-xs text-muted mt-1 leading-relaxed">
              FSSAI, APEDA registered, Certificate of Origin, Phytosanitary, Bill of Lading and customs documentation.
            </p>
          </div>
        </div>

        {/* CTA Bar */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-primary p-6 text-white shadow-floating">
          <div>
            <h4 className="text-lg font-bold">Looking to import Non-Branded products in bulk?</h4>
            <p className="text-xs text-white/80 mt-0.5">
              Contact our international trade team with your port of destination and volume requirements.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/products"
              className="rounded-lg bg-orange px-5 py-2.5 text-xs font-semibold text-white hover:bg-orange/90 transition-colors"
            >
              Browse Non-Branded Catalogue
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
