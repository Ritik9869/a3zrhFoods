import { brandedCategories, getBrandedCategoryBySlug, getFeaturedBrandedCategories, getAllBrandedCategories } from "../../data/branded-categories";
import {
  brandedProducts,
  countProductsByBrandId,
  getBrandedProductById,
  getBrandedProductsByBrandId,
  getFeaturedBrandedProducts,
} from "../../data/branded-products";
import {
  brands,
  getBrandById,
  getBrandBySlug,
  getFeaturedBrands,
  getRelatedBrands,
  getSubBrands,
} from "../../data/brands";
import type { Brand, BrandedProduct } from "@/types/branded";
import type { Locale } from "@/types";
import { t } from "@/lib/utils";

export {
  brandedCategories,
  brandedProducts,
  brands,
  getBrandBySlug,
  getBrandById,
  getFeaturedBrands,
  getSubBrands,
  getRelatedBrands,
  getBrandedProductsByBrandId,
  getFeaturedBrandedProducts,
  getBrandedProductById,
  countProductsByBrandId,
  getBrandedCategoryBySlug,
  getFeaturedBrandedCategories,
  getAllBrandedCategories,
};

export type BrandedSortOption =
  | "recommended"
  | "brand-asc"
  | "brand-desc"
  | "product-asc"
  | "product-desc"
  | "recent";

export type BrandedSearchResult = {
  brands: Brand[];
  products: BrandedProduct[];
};

export function getBrandedProductName(product: BrandedProduct, locale: Locale) {
  return t(product.name, locale);
}

export function getBrandedCategoryName(categorySlug: string, locale: Locale) {
  const cat = getBrandedCategoryBySlug(categorySlug);
  return cat ? t(cat.name, locale) : categorySlug;
}

export function getBrandedProductWithBrand(brandSlug: string, productSlug: string) {
  const brand = getBrandBySlug(brandSlug);
  if (!brand) return null;
  const product = brandedProducts.find(
    (p) => p.slug === productSlug && p.brandId === brand.id && p.active
  );
  if (!product) return null;
  return { brand, product };
}

export function searchBrandedCatalog(query: string, locale: Locale): BrandedSearchResult {
  const q = query.trim().toLowerCase();
  if (!q) return { brands: [], products: [] };

  const matchedBrands = brands.filter(
    (b) =>
      b.active &&
      (b.name.toLowerCase().includes(q) ||
        b.categoryIds.some((cid) => getBrandedCategoryName(cid, locale).toLowerCase().includes(q)))
  );

  const matchedProducts = brandedProducts.filter((p) => {
    if (!p.active) return false;
    const brand = getBrandById(p.brandId);
    const name = t(p.name, locale).toLowerCase();
    const tags = (p.tags ?? []).join(" ").toLowerCase();
    return (
      name.includes(q) ||
      tags.includes(q) ||
      brand?.name.toLowerCase().includes(q)
    );
  });

  return { brands: matchedBrands, products: matchedProducts };
}

export function filterBrands(options: {
  category?: string;
  brandSlugs?: string[];
  query?: string;
  locale: Locale;
}): Brand[] {
  let result = brands.filter((b) => b.active);

  if (!options.brandSlugs?.length) {
    result = result.filter((b) => !b.parentBrandId);
  }

  if (options.category) {
    result = result.filter((b) => b.categoryIds.includes(options.category!));
  }

  if (options.brandSlugs?.length) {
    const set = new Set(options.brandSlugs);
    result = result.filter((b) => set.has(b.slug));
  }

  if (options.query?.trim()) {
    const q = options.query.trim().toLowerCase();
    result = result.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.categoryIds.some((cid) =>
          getBrandedCategoryName(cid, options.locale).toLowerCase().includes(q)
        )
    );
  }

  return result;
}

export function filterProducts(options: {
  category?: string;
  brandId?: string;
  query?: string;
  locale: Locale;
}): BrandedProduct[] {
  let result = brandedProducts.filter((p) => p.active);

  if (options.category) {
    result = result.filter((p) => p.categoryId === options.category);
  }

  if (options.brandId) {
    result = result.filter((p) => p.brandId === options.brandId);
  }

  if (options.query?.trim()) {
    const q = options.query.trim().toLowerCase();
    result = result.filter((p) => {
      const brand = getBrandById(p.brandId);
      return (
        t(p.name, options.locale).toLowerCase().includes(q) ||
        brand?.name.toLowerCase().includes(q) ||
        (p.tags ?? []).some((tag) => tag.includes(q))
      );
    });
  }

  return result;
}

export function sortBrands(items: Brand[], sort: BrandedSortOption): Brand[] {
  const copy = [...items];
  switch (sort) {
    case "brand-desc":
      return copy.sort((a, b) => b.name.localeCompare(a.name));
    case "brand-asc":
    default:
      return copy.sort((a, b) => a.name.localeCompare(b.name));
  }
}

export function sortProducts(
  items: BrandedProduct[],
  sort: BrandedSortOption,
  locale: Locale
): BrandedProduct[] {
  const copy = [...items];
  switch (sort) {
    case "product-desc":
      return copy.sort((a, b) =>
        t(b.name, locale).localeCompare(t(a.name, locale))
      );
    case "product-asc":
      return copy.sort((a, b) =>
        t(a.name, locale).localeCompare(t(b.name, locale))
      );
    case "recent":
      return copy.reverse();
    case "recommended":
    default:
      return copy.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
}

export function getBrandsAlphabetical() {
  const sorted = [...brands]
    .filter((b) => b.active)
    .sort((a, b) => a.name.localeCompare(b.name));

  const groups: Record<string, Brand[]> = {};
  for (const brand of sorted) {
    const letter = brand.name.charAt(0).toUpperCase();
    if (!groups[letter]) groups[letter] = [];
    groups[letter].push(brand);
  }
  return groups;
}

export function getAllActiveBrandsForFilter() {
  return brands.filter((b) => b.active).sort((a, b) => a.name.localeCompare(b.name));
}

export function countProductsInBrandedCategory(categorySlug: string) {
  return brandedProducts.filter((p) => p.active && p.categoryId === categorySlug).length;
}

export function countBrandsInBrandedCategory(categorySlug: string) {
  return brands.filter((b) => b.active && b.categoryIds.includes(categorySlug)).length;
}

export function generateBulkWhatsAppMessage(
  items: { productName: string; brandName: string }[]
): string {
  if (items.length === 0) {
    return "Hello A3ZRH, I would like to enquire about your branded products. Please share your best price and availability.";
  }
  if (items.length === 1) {
    const i = items[0];
    return `Hello A3ZRH, I am interested in ${i.productName} from ${i.brandName}. Please share your best price and availability.`;
  }
  const list = items.map((i, idx) => `${idx + 1}. ${i.brandName} — ${i.productName}`).join("\n");
  return `Hello A3ZRH, I am interested in the following products:\n\n${list}\n\nPlease share your best price and availability.`;
}
