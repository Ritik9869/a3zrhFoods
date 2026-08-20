"use client";

import { Button } from "@/components/common/Button";
import { useEnquiryBasket } from "@/context/EnquiryBasketContext";
import { useRouter } from "@/i18n/navigation";
import type { Brand, BrandedProduct } from "@/types/branded";
import type { Locale } from "@/types";
import { getBrandedProductName } from "@/lib/branded-catalog";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

type Props = {
  product: BrandedProduct;
  brand: Brand;
  locale: Locale;
  variant?: "primary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  redirectToEnquiry?: boolean;
};

export function AddToEnquiryButton({
  product,
  brand,
  locale,
  variant = "primary",
  size = "md",
  className,
  redirectToEnquiry = false,
}: Props) {
  const tb = useTranslations("brandedProducts");
  const { addItem, hasItem, lastAdded, clearLastAdded } = useEnquiryBasket();
  const router = useRouter();
  const [showConfirm, setShowConfirm] = useState(false);
  const inList = hasItem(product.id);

  useEffect(() => {
    if (lastAdded === product.id) {
      setShowConfirm(true);
      const t = setTimeout(() => {
        setShowConfirm(false);
        clearLastAdded();
      }, 2500);
      return () => clearTimeout(t);
    }
  }, [lastAdded, product.id, clearLastAdded]);

  function handleAdd() {
    if (inList) {
      router.push("/enquiry");
      return;
    }
    addItem({
      productId: product.id,
      productSlug: product.slug,
      brandSlug: brand.slug,
      productName: getBrandedProductName(product, locale),
      brandName: brand.name,
      unit: product.unit ?? "",
      image: product.images[0],
    });
    if (redirectToEnquiry) {
      router.push("/enquiry");
    }
  }

  return (
    <div className={cn("relative", className)}>
      <Button
        type="button"
        variant={inList ? "outline" : variant}
        size={size}
        onClick={handleAdd}
        aria-pressed={inList}
      >
        {inList ? tb("viewEnquiryList") : tb("addToEnquiry")}
      </Button>
      {showConfirm ? (
        <p
          role="status"
          className="absolute -bottom-8 left-0 right-0 text-center text-xs text-success"
        >
          {tb("addedToEnquiry")}
        </p>
      ) : null}
    </div>
  );
}

export function GetBestPriceButton({
  product,
  brand,
  locale,
  className,
}: Omit<Props, "variant" | "redirectToEnquiry">) {
  const tb = useTranslations("brandedProducts");
  const { addItem, hasItem } = useEnquiryBasket();
  const router = useRouter();
  const inList = hasItem(product.id);

  function handleClick() {
    if (!inList) {
      addItem({
        productId: product.id,
        productSlug: product.slug,
        brandSlug: brand.slug,
        productName: getBrandedProductName(product, locale),
        brandName: brand.name,
        unit: product.unit ?? "",
        image: product.images[0],
      });
    }
    router.push("/enquiry");
  }

  return (
    <Button type="button" size="lg" className={className} onClick={handleClick}>
      {tb("getBestPrice")}
    </Button>
  );
}
