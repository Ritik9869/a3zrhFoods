"use client";

import { BrandAlphabetFilter } from "@/components/branded/BrandAlphabetFilter";
import { BrandCard } from "@/components/branded/BrandCard";
import { BrandedFilters } from "@/components/branded/BrandedFilters";
import { BrandedProductCard } from "@/components/branded/BrandedProductCard";
import { ProductFinder } from "@/components/branded/ProductFinder";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { useEnquiry } from "@/context/EnquiryContext";
import { useRouter } from "@/i18n/navigation";
import type { Brand, BrandedProduct } from "@/types/branded";
import type { Locale } from "@/types";
import {
  filterBrands,
  filterProducts,
  getAllActiveBrandsForFilter,
  getBrandedCategoryName,
  getFeaturedBrandedProducts,
  getFeaturedBrands,
  searchBrandedCatalog,
  sortBrands,
  sortProducts,
  brands,
  type BrandedSortOption,
} from "@/lib/branded-catalog";
import { brandedCategories } from "@/lib/branded-catalog";
import { getBrandBySlug } from "@/lib/branded-catalog";
import { useTranslations } from "next-intl";
import { useCallback, useMemo, useState, useTransition } from "react";

type Props = {
  locale: Locale;
  initialQuery?: string;
  initialCategory?: string;
  initialBrand?: string;
};

const BRANDS_PER_PAGE = 12;

export function BrandedCatalogClient({
  locale,
  initialQuery = "",
  initialCategory = "",
  initialBrand = "",
}: Props) {
  const tb = useTranslations("brandedProducts");
  const { openQuick } = useEnquiry();
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [brandSlug, setBrandSlug] = useState(initialBrand);
  const [sort, setSort] = useState<BrandedSortOption>("recommended");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [brandPage, setBrandPage] = useState(1);
  const [letterFilter, setLetterFilter] = useState("");
  const [, startTransition] = useTransition();

  const syncUrl = useCallback(
    (q: string, cat: string, brand: string) => {
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (cat) params.set("category", cat);
      if (brand) params.set("brand", brand);
      const qs = params.toString();
      startTransition(() => {
        router.replace(`/products/branded-products${qs ? `?${qs}` : ""}`);
      });
    },
    [router]
  );

  const categories = useMemo(
    () =>
      brandedCategories
        .filter((c) => c.active)
        .sort((a, b) => a.order - b.order)
        .map((c) => ({ slug: c.slug, label: getBrandedCategoryName(c.slug, locale) })),
    [locale]
  );

  const allBrands = useMemo(() => getAllActiveBrandsForFilter(), []);

  const searchResults = useMemo(() => {
    if (!query.trim()) return null;
    return searchBrandedCatalog(query, locale);
  }, [query, locale]);

  const filteredBrands = useMemo(() => {
    const brand = getBrandBySlug(brandSlug);
    let items = filterBrands({
      category: category || undefined,
      brandSlugs: brand ? [brand.slug] : undefined,
      query: query || undefined,
      locale,
    });
    if (letterFilter) {
      items = items.filter((b) => b.name.charAt(0).toUpperCase() === letterFilter);
    }
    return sortBrands(items, sort === "product-asc" || sort === "product-desc" ? "brand-asc" : sort);
  }, [category, brandSlug, query, locale, sort, letterFilter]);

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    for (const b of brands.filter((x) => x.active && !x.parentBrandId)) {
      set.add(b.name.charAt(0).toUpperCase());
    }
    return set;
  }, []);

  const filteredProducts = useMemo(() => {
    const brand = getBrandBySlug(brandSlug);
    const items = filterProducts({
      category: category || undefined,
      brandId: brand?.id,
      query: query || undefined,
      locale,
    });
    return sortProducts(items, sort, locale);
  }, [category, brandSlug, query, locale, sort]);

  const visibleBrands = filteredBrands.slice(0, brandPage * BRANDS_PER_PAGE);
  const featuredBrands = getFeaturedBrands();
  const featuredProducts = getFeaturedBrandedProducts();

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    syncUrl(query, category, brandSlug);
  }

  return (
    <>
      <section className="hero-dark-shell border-b border-border py-14 md:py-20">
        <div className="trade-grid absolute inset-0" aria-hidden />
        <Container className="relative">
          <p className="eyebrow text-gold">{tb("eyebrow")}</p>
          <h1 className="heading-editorial mt-4 max-w-3xl text-3xl md:text-4xl lg:text-5xl">
            {tb("title")}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85">{tb("subtitle")}</p>
          <form onSubmit={handleSearchSubmit} className="mt-6 max-w-xl">
            <label htmlFor="brand-search" className="sr-only">
              {tb("searchPlaceholder")}
            </label>
            <div className="flex gap-2">
              <input
                id="brand-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tb("searchPlaceholder")}
                className="flex-1 rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 backdrop-blur-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50"
              />
              <Button type="submit" variant="inverse">
                {tb("search")}
              </Button>
            </div>
          </form>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              size="lg"
              variant="inverse"
              onClick={() => document.getElementById("all-brands")?.scrollIntoView({ behavior: "smooth" })}
            >
              {tb("browseBrands")}
            </Button>
            <Button size="lg" variant="onDark" onClick={openQuick}>
              {tb("bulkEnquiry")}
            </Button>
          </div>
        </Container>
      </section>

      <Container className="py-8">
        <div className="mb-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => {
              setCategory("");
              syncUrl(query, "", brandSlug);
            }}
            className={`rounded-full px-4 py-1.5 text-sm ${!category ? "bg-primary text-white" : "border border-border bg-surface"}`}
          >
            {tb("allCategories")}
          </button>
          {categories.slice(0, 8).map((c) => (
            <button
              key={c.slug}
              type="button"
              onClick={() => {
                setCategory(c.slug);
                syncUrl(query, c.slug, brandSlug);
              }}
              className={`rounded-full px-4 py-1.5 text-sm ${category === c.slug ? "bg-primary text-white" : "border border-border bg-surface"}`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="mb-4 rounded-md border border-border px-4 py-2 text-sm font-medium md:hidden"
          onClick={() => setMobileFiltersOpen(true)}
          aria-expanded={mobileFiltersOpen}
        >
          {tb("filters")}
        </button>

        <div className="flex gap-8">
          <BrandedFilters
            className="hidden w-56 shrink-0 md:block"
            categories={categories}
            brands={allBrands.map((b) => ({ slug: b.slug, name: b.name }))}
            selectedCategory={category}
            selectedBrand={brandSlug}
            sort={sort}
            onCategoryChange={(slug) => {
              setCategory(slug);
              syncUrl(query, slug, brandSlug);
            }}
            onBrandChange={(slug) => {
              setBrandSlug(slug);
              syncUrl(query, category, slug);
            }}
            onSortChange={setSort}
            onClear={() => {
              setCategory("");
              setBrandSlug("");
              syncUrl(query, "", "");
            }}
          />

          <div className="min-w-0 flex-1">
            {searchResults && query.trim() ? (
              <SearchResults
                locale={locale}
                brands={searchResults.brands}
                products={searchResults.products}
              />
            ) : (
              <>
                {!category && !brandSlug && !query && (
                  <>
                    <section className="mb-10">
                      <h2 className="mb-4 font-serif text-xl font-semibold">{tb("featuredBrands")}</h2>
                      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {featuredBrands.map((b) => (
                          <BrandCard key={b.id} brand={b} locale={locale} />
                        ))}
                      </div>
                    </section>
                    {featuredProducts.length > 0 && (
                      <section className="mb-10">
                        <h2 className="mb-4 font-serif text-xl font-semibold">{tb("popularProducts")}</h2>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                          {featuredProducts.map((p) => {
                            const b = getBrandBySlug(
                              allBrands.find((x) => x.id === p.brandId)?.slug ?? ""
                            );
                            if (!b) return null;
                            return (
                              <BrandedProductCard key={p.id} product={p} brand={b} locale={locale} />
                            );
                          })}
                        </div>
                      </section>
                    )}
                  </>
                )}

                <section id="all-brands" className="mb-10">
                  <h2 className="mb-4 font-serif text-xl font-semibold">{tb("allBrands")}</h2>
                  <BrandAlphabetFilter
                    activeLetter={letterFilter || undefined}
                    availableLetters={availableLetters}
                    onLetterClick={(letter) =>
                      setLetterFilter((prev) => (prev === letter ? "" : letter))
                    }
                    className="mb-4"
                  />
                  {visibleBrands.length === 0 ? (
                    <p className="text-muted">{tb("noBrandsFound")}</p>
                  ) : (
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {visibleBrands.map((b) => (
                        <BrandCard key={b.id} brand={b} locale={locale} />
                      ))}
                    </div>
                  )}
                  {visibleBrands.length < filteredBrands.length && (
                    <Button
                      className="mt-6"
                      variant="outline"
                      onClick={() => setBrandPage((p) => p + 1)}
                    >
                      {tb("loadMore")}
                    </Button>
                  )}
                </section>

                {filteredProducts.length > 0 && (
                  <section>
                    <h2 className="mb-4 font-serif text-xl font-semibold">{tb("matchingProducts")}</h2>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      {filteredProducts.map((p) => {
                        const b = allBrands.find((x) => x.id === p.brandId);
                        if (!b) return null;
                        return (
                          <BrandedProductCard key={p.id} product={p} brand={b} locale={locale} />
                        );
                      })}
                    </div>
                  </section>
                )}
              </>
            )}

            <ProductFinder locale={locale} brands={allBrands} products={filteredProducts} />

            <section className="mt-12 rounded-xl border border-border bg-primary/5 p-8 text-center">
              <h2 className="font-serif text-xl font-semibold">{tb("bulkCtaTitle")}</h2>
              <p className="mx-auto mt-2 max-w-lg text-muted">{tb("bulkCtaSub")}</p>
              <Button className="mt-4" size="lg" onClick={openQuick}>
                {tb("bulkEnquiry")}
              </Button>
            </section>
          </div>
        </div>
      </Container>

      {mobileFiltersOpen ? (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-black/40"
            aria-label={tb("closeFilters")}
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="absolute bottom-0 left-0 right-0 max-h-[80vh] overflow-y-auto rounded-t-xl bg-surface p-6">
            <BrandedFilters
              categories={categories}
              brands={allBrands.map((b) => ({ slug: b.slug, name: b.name }))}
              selectedCategory={category}
              selectedBrand={brandSlug}
              sort={sort}
              onCategoryChange={(slug) => {
                setCategory(slug);
                syncUrl(query, slug, brandSlug);
              }}
              onBrandChange={(slug) => {
                setBrandSlug(slug);
                syncUrl(query, category, slug);
              }}
              onSortChange={setSort}
              onClear={() => {
                setCategory("");
                setBrandSlug("");
                syncUrl(query, "", "");
              }}
            />
            <Button className="mt-4 w-full" onClick={() => setMobileFiltersOpen(false)}>
              {tb("applyFilters")}
            </Button>
          </div>
        </div>
      ) : null}
    </>
  );
}

function SearchResults({
  locale,
  brands,
  products,
}: {
  locale: Locale;
  brands: Brand[];
  products: BrandedProduct[];
}) {
  const tb = useTranslations("brandedProducts");
  const allBrands = getAllActiveBrandsForFilter();

  if (brands.length === 0 && products.length === 0) {
    return <p className="text-muted">{tb("noResults")}</p>;
  }

  return (
    <div className="space-y-8">
      {brands.length > 0 && (
        <section>
          <h2 className="mb-3 font-semibold">{tb("brands")}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {brands.map((b) => (
              <BrandCard key={b.id} brand={b} locale={locale} />
            ))}
          </div>
        </section>
      )}
      {products.length > 0 && (
        <section>
          <h2 className="mb-3 font-semibold">{tb("products")}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => {
              const b = allBrands.find((x) => x.id === p.brandId);
              if (!b) return null;
              return <BrandedProductCard key={p.id} product={p} brand={b} locale={locale} />;
            })}
          </div>
        </section>
      )}
    </div>
  );
}
