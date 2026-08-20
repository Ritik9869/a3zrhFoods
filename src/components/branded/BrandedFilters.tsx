"use client";

import type { BrandedSortOption } from "@/lib/branded-catalog";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

type Props = {
  categories: { slug: string; label: string }[];
  brands: { slug: string; name: string }[];
  selectedCategory: string;
  selectedBrand: string;
  sort: BrandedSortOption;
  onCategoryChange: (slug: string) => void;
  onBrandChange: (slug: string) => void;
  onSortChange: (sort: BrandedSortOption) => void;
  onClear: () => void;
  className?: string;
  id?: string;
};

export function BrandedFilters({
  categories,
  brands,
  selectedCategory,
  selectedBrand,
  sort,
  onCategoryChange,
  onBrandChange,
  onSortChange,
  onClear,
  className,
  id,
}: Props) {
  const tb = useTranslations("brandedProducts");

  return (
    <aside id={id} className={cn("space-y-6", className)} aria-label={tb("filters")}>
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
          {tb("categoryFilter")}
        </h2>
        <ul className="space-y-1">
          <li>
            <FilterButton
              active={!selectedCategory}
              onClick={() => onCategoryChange("")}
              label={tb("allCategories")}
            />
          </li>
          {categories.map((c) => (
            <li key={c.slug}>
              <FilterButton
                active={selectedCategory === c.slug}
                onClick={() => onCategoryChange(c.slug)}
                label={c.label}
              />
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
          {tb("brandFilter")}
        </h2>
        <ul className="max-h-64 space-y-1 overflow-y-auto pe-1">
          <li>
            <FilterButton
              active={!selectedBrand}
              onClick={() => onBrandChange("")}
              label={tb("allBrands")}
            />
          </li>
          {brands.map((b) => (
            <li key={b.slug}>
              <FilterButton
                active={selectedBrand === b.slug}
                onClick={() => onBrandChange(b.slug)}
                label={b.name}
              />
            </li>
          ))}
        </ul>
      </div>

      <div>
        <label htmlFor="branded-sort" className="mb-2 block text-sm font-semibold uppercase tracking-wide text-muted">
          {tb("sortBy")}
        </label>
        <select
          id="branded-sort"
          value={sort}
          onChange={(e) => onSortChange(e.target.value as BrandedSortOption)}
          className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm"
        >
          <option value="recommended">{tb("sortRecommended")}</option>
          <option value="brand-asc">{tb("sortBrandAsc")}</option>
          <option value="brand-desc">{tb("sortBrandDesc")}</option>
          <option value="product-asc">{tb("sortProductAsc")}</option>
          <option value="product-desc">{tb("sortProductDesc")}</option>
        </select>
      </div>

      {(selectedCategory || selectedBrand) && (
        <button
          type="button"
          onClick={onClear}
          className="text-sm font-medium text-primary hover:underline"
        >
          {tb("clearFilters")}
        </button>
      )}
    </aside>
  );
}

function FilterButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "w-full rounded-md px-3 py-1.5 text-start text-sm transition-colors",
        active ? "bg-primary/10 font-medium text-primary" : "text-muted hover:bg-surface-muted hover:text-[rgb(var(--color-text))]"
      )}
    >
      {label}
    </button>
  );
}
