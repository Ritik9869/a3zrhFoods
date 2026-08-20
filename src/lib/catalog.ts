import type { Product, Category } from "@/types";
import type { Locale } from "@/types";
import { t } from "@/lib/utils";
import { categories, getCategoryBySlug } from "../../data/categories";
import {
  products,
  getProductBySlug,
  getProductsByCategory,
  searchProducts,
  getRelatedProducts,
  getFeaturedProducts,
} from "../../data/products";

export { categories, products, getProductBySlug, getProductsByCategory, searchProducts, getRelatedProducts, getFeaturedProducts, getCategoryBySlug };

export function getProductName(product: Product, locale: Locale) {
  return t(product.name, locale);
}

export function getCategoryName(category: Category, locale: Locale) {
  return t(category.name, locale);
}

export function countProductsInCategory(categorySlug: string) {
  return getProductsByCategory(categorySlug).length;
}

export const PRODUCTS_PER_PAGE = 12;

export function paginateProducts<T>(items: T[], page: number, perPage = PRODUCTS_PER_PAGE) {
  const start = (page - 1) * perPage;
  return {
    items: items.slice(start, start + perPage),
    total: items.length,
    totalPages: Math.ceil(items.length / perPage) || 1,
    page,
  };
}

export type SortOption = "name-asc" | "name-desc" | "featured";

export function sortProducts(items: Product[], sort: SortOption, locale: Locale) {
  const copy = [...items];
  if (sort === "featured") {
    return copy.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
  return copy.sort((a, b) => {
    const cmp = t(a.name, locale).localeCompare(t(b.name, locale));
    return sort === "name-desc" ? -cmp : cmp;
  });
}
