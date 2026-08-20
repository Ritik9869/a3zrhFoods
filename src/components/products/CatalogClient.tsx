"use client";

import { Button } from "@/components/common/Button";
import { ProductGrid } from "@/components/products/ProductGrid";
import {
  PRODUCTS_PER_PAGE,
  paginateProducts,
  sortProducts,
  type SortOption,
} from "@/lib/catalog";
import { t } from "@/lib/utils";
import type { Locale, Product } from "@/types";
import { categories } from "../../../data/categories";
import { searchProducts } from "../../../data/products";
import { useTranslations } from "next-intl";
import { useCallback, useMemo, useState } from "react";

type Props = {
  initialProducts: Product[];
  locale: Locale;
  initialCategory?: string;
  initialQuery?: string;
};

export function CatalogClient({
  initialProducts,
  locale,
  initialCategory = "",
  initialQuery = "",
}: Props) {
  const tProducts = useTranslations("products");
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [subcategory, setSubcategory] = useState("");
  const [sort, setSort] = useState<SortOption>("featured");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let items = query.trim()
      ? searchProducts(query, locale)
      : [...initialProducts];

    if (subcategory) {
      items = items.filter(
        (p) => p.subcategorySlug === subcategory || p.categorySlug === subcategory
      );
    } else if (category) {
      items = items.filter(
        (p) => p.categorySlug === category || p.subcategorySlug === category
      );
    }

    return sortProducts(items, sort, locale);
  }, [query, category, subcategory, sort, locale, initialProducts]);

  const { items, total, totalPages } = paginateProducts(filtered, page, PRODUCTS_PER_PAGE);

  const rootCategories = useMemo(
    () => categories.filter((c) => !c.parentSlug).sort((a, b) => a.order - b.order),
    []
  );

  const subcategories = useMemo(() => {
    if (!category) return [];
    return categories
      .filter((c) => c.parentSlug === category)
      .sort((a, b) => a.order - b.order);
  }, [category]);

  const resetPage = useCallback(() => setPage(1), []);

  const clearFilters = () => {
    setQuery("");
    setCategory("");
    setSubcategory("");
    setSort("featured");
    setPage(1);
  };

  const hasFilters = query || category || subcategory || sort !== "featured";

  return (
    <div className="space-y-8">
      <div className="rounded-lg border border-border bg-surface p-4 shadow-card md:p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <label htmlFor="catalog-search" className="sr-only">
              {tProducts("searchPlaceholder")}
            </label>
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                resetPage();
              }}
              placeholder={tProducts("searchPlaceholder")}
              className="w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div>
            <label htmlFor="catalog-category" className="mb-1 block text-xs font-medium text-muted">
              {tProducts("filterCategory")}
            </label>
            <select
              id="catalog-category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setSubcategory("");
                resetPage();
              }}
              className="w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm"
            >
              <option value="">{tProducts("allCategories")}</option>
              {rootCategories.map((cat) => (
                <option key={cat.id} value={cat.slug}>
                  {t(cat.name, locale)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="catalog-sort" className="mb-1 block text-xs font-medium text-muted">
              {tProducts("sortBy")}
            </label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as SortOption);
                resetPage();
              }}
              className="w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm"
            >
              <option value="featured">{tProducts("sortFeatured")}</option>
              <option value="name-asc">{tProducts("sortNameAsc")}</option>
              <option value="name-desc">{tProducts("sortNameDesc")}</option>
            </select>
          </div>
        </div>

        {subcategories.length > 0 ? (
          <div className="mt-4">
            <label htmlFor="catalog-subcategory" className="mb-1 block text-xs font-medium text-muted">
              {tProducts("filterSubcategory")}
            </label>
            <select
              id="catalog-subcategory"
              value={subcategory}
              onChange={(e) => {
                setSubcategory(e.target.value);
                resetPage();
              }}
              className="w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm md:max-w-xs"
            >
              <option value="">{tProducts("allCategories")}</option>
              {subcategories.map((sub) => (
                <option key={sub.id} value={sub.slug}>
                  {t(sub.name, locale)}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted">
            {tProducts("productsFound", { count: total })}
          </p>
          {hasFilters ? (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              {tProducts("clearFilters")}
            </Button>
          ) : null}
        </div>
      </div>

      {items.length > 0 ? (
        <ProductGrid products={items} locale={locale} />
      ) : (
        <div className="rounded-lg border border-dashed border-border py-16 text-center">
          <p className="text-muted">{tProducts("noProducts")}</p>
          {query ? (
            <Button variant="outline" size="sm" className="mt-4" onClick={() => setQuery("")}>
              {tProducts("clearSearch")}
            </Button>
          ) : null}
        </div>
      )}

      {totalPages > 1 ? (
        <nav
          className="flex flex-wrap items-center justify-center gap-2"
          aria-label="Pagination"
        >
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
          >
            ←
          </Button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Button
              key={p}
              variant={p === page ? "primary" : "outline"}
              size="sm"
              onClick={() => setPage(p)}
              aria-current={p === page ? "page" : undefined}
            >
              {p}
            </Button>
          ))}
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            {tProducts("loadMore")}
          </Button>
        </nav>
      ) : null}
    </div>
  );
}
