"use client";

import { AddToEnquiryButton } from "@/components/branded/AddToEnquiryButton";
import { Button } from "@/components/common/Button";
import type { Brand, BrandedProduct } from "@/types/branded";
import type { Locale } from "@/types";
import { getBrandedProductName, getBrandedProductsByBrandId } from "@/lib/branded-catalog";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

type Props = {
  locale: Locale;
  brands: Brand[];
  products: BrandedProduct[];
};

export function ProductFinder({ locale, brands, products }: Props) {
  const tb = useTranslations("brandedProducts");
  const [brandId, setBrandId] = useState("");
  const [productId, setProductId] = useState("");

  const brandProducts = useMemo(() => {
    if (!brandId) return [];
    return getBrandedProductsByBrandId(brandId);
  }, [brandId]);

  const selectedBrand = brands.find((b) => b.id === brandId);
  const selectedProduct = products.find((p) => p.id === productId) ?? brandProducts.find((p) => p.id === productId);

  return (
    <section className="mt-10 rounded-xl border border-border bg-surface p-6">
      <h2 className="font-serif text-lg font-semibold">{tb("lookingFor")}</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div>
          <label htmlFor="finder-brand" className="mb-1 block text-sm font-medium">
            {tb("selectBrand")}
          </label>
          <select
            id="finder-brand"
            value={brandId}
            onChange={(e) => {
              setBrandId(e.target.value);
              setProductId("");
            }}
            className="w-full rounded-md border border-border px-3 py-2 text-sm"
          >
            <option value="">{tb("selectBrand")}</option>
            {brands.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="finder-product" className="mb-1 block text-sm font-medium">
            {tb("selectProduct")}
          </label>
          <select
            id="finder-product"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            disabled={!brandId}
            className="w-full rounded-md border border-border px-3 py-2 text-sm disabled:opacity-50"
          >
            <option value="">{tb("selectProduct")}</option>
            {brandProducts.map((p) => (
              <option key={p.id} value={p.id}>
                {getBrandedProductName(p, locale)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          {selectedBrand && selectedProduct ? (
            <AddToEnquiryButton
              product={selectedProduct}
              brand={selectedBrand}
              locale={locale}
              className="w-full"
            />
          ) : (
            <Button disabled className="w-full">
              {tb("addToEnquiry")}
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
