import type { LocalizedString } from "@/types";

export type BrandedCategory = {
  id: string;
  slug: string;
  name: LocalizedString;
  shortDescription?: LocalizedString;
  image?: string;
  /** CSS gradient fallback when image unavailable */
  gradientFrom?: string;
  gradientTo?: string;
  order: number;
  active: boolean;
  featured?: boolean;
};

export type Company = {
  id: string;
  slug: string;
  name: string;
  description?: LocalizedString;
  logo?: string;
  active: boolean;
};

export type Brand = {
  id: string;
  slug: string;
  name: string;
  parentCompanyId?: string;
  parentBrandId?: string;
  description?: LocalizedString;
  shortDescription?: LocalizedString;
  logo?: string;
  categoryIds: string[];
  featured?: boolean;
  active: boolean;
  relatedBrandIds?: string[];
};

export type BrandedProduct = {
  id: string;
  slug: string;
  name: LocalizedString;
  brandId: string;
  categoryId: string;
  subcategoryId?: string;
  description?: LocalizedString;
  shortDescription?: LocalizedString;
  images: string[];
  packSize?: string;
  unit?: string;
  specifications?: { label: LocalizedString; value: LocalizedString }[];
  availableForEnquiry: boolean;
  featured?: boolean;
  active: boolean;
  tags?: string[];
  comingSoon?: boolean;
};

export type EnquiryBasketItem = {
  productId: string;
  productSlug: string;
  brandSlug: string;
  productName: string;
  brandName: string;
  quantity: string;
  unit: string;
  image?: string;
};

export type BulkEnquiryPayload = {
  type: "bulk";
  items: EnquiryBasketItem[];
  name: string;
  company?: string;
  email: string;
  countryCode: string;
  mobile: string;
  country?: string;
  requirementDetails: string;
  locale: string;
};
