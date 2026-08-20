import { brandedProducts } from "../../../data/branded-products";
import { getBrandById } from "../../../data/brands";
import { getBrandedCategoryBySlug } from "../../../data/branded-categories";
import { sanitizeField } from "@/lib/email/sanitize";
import type { EnquiryProductSnapshot } from "@/lib/email/types";

function snapshotFromProduct(
  productId: string,
  quantity?: string,
  unit?: string
): EnquiryProductSnapshot | null {
  const product = brandedProducts.find((p) => p.id === productId && p.active);
  if (!product) return null;

  const brand = getBrandById(product.brandId);
  const category = getBrandedCategoryBySlug(product.categoryId);

  return {
    productId,
    brand: brand?.name ?? "Unknown",
    name: product.name.en,
    category: category?.name.en ?? product.categoryId,
    quantity: sanitizeField(quantity || "1", 40),
    unit: sanitizeField(unit || product.unit || "", 40),
  };
}

export function resolveBulkProducts(
  items: { productId: string; quantity?: string; unit?: string }[]
): { ok: true; products: EnquiryProductSnapshot[] } | { ok: false } {
  if (!items.length || items.length > 50) return { ok: false };

  const products: EnquiryProductSnapshot[] = [];
  const seen = new Set<string>();

  for (const item of items) {
    if (!item.productId || typeof item.productId !== "string") return { ok: false };
    if (seen.has(item.productId)) continue;
    seen.add(item.productId);

    const snap = snapshotFromProduct(item.productId, item.quantity, item.unit);
    if (!snap) return { ok: false };
    products.push(snap);
  }

  if (products.length === 0) return { ok: false };
  return { ok: true, products };
}

export function resolveSingleProduct(
  productSlug: string,
  quantity?: string,
  unit?: string
): EnquiryProductSnapshot | null {
  const product = brandedProducts.find((p) => p.slug === productSlug && p.active);
  if (!product) return null;
  return snapshotFromProduct(product.id, quantity, unit);
}
