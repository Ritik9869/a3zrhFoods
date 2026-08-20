"use client";

import { Container } from "@/components/common/Container";
import { ProductCard } from "@/components/catalog/ProductCard";
import { Link } from "@/i18n/navigation";
import type { Category, Product } from "@/types";
import type { Locale } from "@/types";
import type { SortOption } from "@/lib/catalog";
import {
  PRODUCTS_PER_PAGE,
  getCategoryName,
  getProductName,
  sortProducts,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

type Props = {
  locale: Locale;
  products: Product[];
  categories: Category[];
  initialCategory?: string;
  initialQuery?: string;
};

export function CatalogClient({
  locale,
  products: allProducts,
  categories,
  initialCategory,
  initialQuery = "",
}: Props) {
  const t = useTranslations("products");
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory || "");
  const [sort, setSort] = useState<SortOption>("featured");
  const [page, setPage] = useState(1);

  const rootCategories = useMemo(
    () => categories.filter((c) => !c.parentSlug).sort((a, b) => a.order - b.order),
    [categories]
  );

  const filtered = useMemo(() => {
    let items = [...allProducts];
    const q = query.trim().toLowerCase();
    if (q) {
      items = items.filter((p) => {
        const haystack = [
          getProductName(p, locale),
          p.description?.[locale] || p.description?.en || "",
          p.categorySlug,
          p.subcategorySlug || "",
          ...(p.tags || []),
        ]
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      });
    }
    if (category) {
      items = items.filter(
        (p) => p.categorySlug === category || p.subcategorySlug === category
      );
    }
    return sortProducts(items, sort, locale);
  }, [allProducts, query, category, sort, locale]);

  const visibleCount = page * PRODUCTS_PER_PAGE;
  const items = filtered.slice(0, visibleCount);
  const total = filtered.length;
  const totalPages = Math.ceil(total / PRODUCTS_PER_PAGE) || 1;

  function clearFilters() {
    setQuery("");
    setCategory("");
    setPage(1);
  }

  const selectedCategoryObj = useMemo(
    () => categories.find((c) => c.slug === category),
    [categories, category]
  );

  return (
    <Container className="section-padding pb-24">
      {/* B2B Sourcing Banner & Switcher */}
      <div className="mb-8 overflow-hidden rounded-2xl border border-orange/20 bg-gradient-to-r from-orange/10 via-surface to-surface p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-orange/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-orange mb-2">
              <span>Non-Branded Sourcing Desk</span>
              <span>•</span>
              <span>Bulk / OEM / Private Label</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold font-serif text-primary">
              100% Authentic Indian Commodities & Goods
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-1 max-w-2xl">
              All items are sourced directly from trusted Indian farms, millers, and master craftsmen. Full support for custom packaging, OEM branding, laboratory testing and international export compliance.
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link
              href="/products/branded-products"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-xs font-semibold text-primary hover:border-orange hover:text-orange transition-colors shadow-sm"
            >
              <span>Switch to Branded FMCG</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Category Scrollable Chips Filter */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-muted">
            Filter by Category ({rootCategories.length})
          </span>
          {category && (
            <button
              type="button"
              onClick={() => { setCategory(""); setPage(1); }}
              className="text-xs font-semibold text-orange hover:underline"
            >
              Show All Products
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => { setCategory(""); setPage(1); }}
            className={cn(
              "rounded-xl px-4 py-2 text-xs font-semibold transition-all",
              !category
                ? "bg-primary text-white shadow-sm"
                : "border border-border bg-surface text-muted hover:border-orange/50 hover:text-primary"
            )}
          >
            All Categories ({allProducts.length})
          </button>
          {rootCategories.map((c) => {
            const count = allProducts.filter(
              (p) => p.categorySlug === c.slug || p.subcategorySlug === c.slug
            ).length;
            const isSelected = category === c.slug;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => { setCategory(isSelected ? "" : c.slug); setPage(1); }}
                className={cn(
                  "rounded-xl px-3.5 py-2 text-xs font-semibold transition-all flex items-center gap-1.5",
                  isSelected
                    ? "bg-orange text-white shadow-sm"
                    : "border border-border bg-surface text-[rgb(var(--color-text))] hover:border-orange/50 hover:text-primary"
                )}
              >
                <span>{getCategoryName(c, locale)}</span>
                <span className={cn(
                  "rounded-full px-1.5 py-0.2 text-[10px]",
                  isSelected ? "bg-white/25 text-white" : "bg-surface-muted text-muted"
                )}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Sort Controls Bar */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 md:flex-row md:flex-wrap md:items-center md:justify-between shadow-sm">
        <div className="flex-1 min-w-[220px]">
          <div className="relative">
            <svg
              className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              placeholder={t("searchPlaceholder")}
              className="w-full rounded-xl border border-border bg-surface-muted/30 pl-10 pr-4 py-2.5 text-sm text-[rgb(var(--color-text))] placeholder:text-muted focus:border-orange focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted hover:text-primary"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <label className="text-xs font-medium text-muted whitespace-nowrap">{t("sortBy")}:</label>
            <select
              value={sort}
              onChange={(e) => { setSort(e.target.value as SortOption); setPage(1); }}
              className="rounded-xl border border-border bg-surface px-3 py-2 text-xs font-semibold text-primary focus:border-orange focus:outline-none"
            >
              <option value="featured">{t("sortFeatured")}</option>
              <option value="name-asc">{t("sortNameAsc")}</option>
              <option value="name-desc">{t("sortNameDesc")}</option>
            </select>
          </div>

          {(query || category) && (
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-xl border border-border px-3 py-2 text-xs font-semibold text-muted hover:text-orange hover:border-orange transition-colors"
            >
              {t("clearFilters")}
            </button>
          )}
        </div>
      </div>

      {/* Selected Category Header if Active */}
      {selectedCategoryObj && (
        <div className="mb-6 rounded-2xl border border-border bg-surface p-5">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-orange/15 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-orange">
              Category
            </span>
            <h3 className="text-lg font-bold text-primary">
              {getCategoryName(selectedCategoryObj, locale)}
            </h3>
          </div>
          <p className="mt-1.5 text-xs text-muted leading-relaxed">
            {selectedCategoryObj.description[locale]}
          </p>
        </div>
      )}

      {/* Results Header Count */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm font-semibold text-muted">
          Showing <span className="text-primary font-bold">{Math.min(items.length, total)}</span> of <span className="text-primary font-bold">{total}</span> non-branded products
        </p>
      </div>

      {/* Products Grid */}
      {items.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-12 text-center">
          <p className="text-base font-bold text-primary">{t("noProducts")}</p>
          <p className="text-xs text-muted mt-1">Try adjusting your search keywords or clearing selected filters.</p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-orange px-5 py-2 text-xs font-semibold text-white hover:bg-orange/90"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      )}

      {/* Load More Pagination */}
      {page < totalPages ? (
        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => setPage((p) => p + 1)}
            className="rounded-xl border border-border bg-surface px-8 py-3 text-sm font-bold text-primary hover:border-orange hover:text-orange hover:shadow-floating transition-all"
          >
            {t("loadMore")} ({total - visibleCount} more available)
          </button>
        </div>
      ) : null}
    </Container>
  );
}
