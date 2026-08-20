import { brands } from "../../data/brands";
import { brandedProducts } from "../../data/branded-products";
import { locales } from "@/i18n/config";
import { siteUrl } from "@/lib/site";
import { categories } from "../../data/categories";
import { products } from "../../data/products";
import type { MetadataRoute } from "next";

const staticPaths = [
  "",
  "/why-a3zh",
  "/products",
  "/products/branded-products",
  "/enquiry",
  "/contact",
  "/search",
  "/privacy-policy",
  "/terms-and-conditions",
  "/return-refund-policy",
  "/sitemap",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const locale of locales) {
    for (const path of staticPaths) {
      entries.push({
        url: `${siteUrl}/${locale}${path}`,
        lastModified: now,
        changeFrequency: path === "" ? "weekly" : "monthly",
        priority: path === "" ? 1 : 0.7,
      });
    }

    for (const category of categories) {
      entries.push({
        url: `${siteUrl}/${locale}/category/${category.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.8,
      });
    }

    for (const product of products) {
      entries.push({
        url: `${siteUrl}/${locale}/products/${product.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }

    for (const brand of brands) {
      entries.push({
        url: `${siteUrl}/${locale}/products/branded-products/${brand.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.85,
      });
    }

    for (const bp of brandedProducts) {
      const brand = brands.find((b) => b.id === bp.brandId);
      if (!brand) continue;
      entries.push({
        url: `${siteUrl}/${locale}/products/branded-products/${brand.slug}/${bp.slug}`,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 0.9,
      });
    }
  }

  return entries;
}
