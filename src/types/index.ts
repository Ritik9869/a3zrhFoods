import type { AppLocale } from "@/i18n/config";

export type Locale = AppLocale;

/** Product/category copy — English required; other locales optional (fallback to en). */
export type LocalizedString = Partial<Record<Locale, string>> & { en: string };

export type Product = {
  id: string;
  slug: string;
  name: LocalizedString;
  description: LocalizedString;
  shortDescription: LocalizedString;
  categorySlug: string;
  subcategorySlug?: string;
  images: string[];
  specifications: { label: LocalizedString; value: LocalizedString }[];
  features?: LocalizedString[];
  countryOfOrigin?: LocalizedString;
  minimumOrderQuantity?: LocalizedString;
  packaging?: LocalizedString;
  businessType?: LocalizedString;
  applications?: LocalizedString[];
  featured?: boolean;
  enquiryEnabled: boolean;
  tags?: string[];
};

export type Category = {
  id: string;
  slug: string;
  name: LocalizedString;
  description: LocalizedString;
  shortDescription: LocalizedString;
  image: string;
  parentSlug?: string;
  featured?: boolean;
  order: number;
};

export type Testimonial = {
  id: string;
  quote: LocalizedString;
  name: string;
  company: string;
  role: LocalizedString;
  demo: boolean;
};

export type EnquiryPayload = {
  type: "general" | "product" | "quick" | "contact";
  productSlug?: string;
  productName?: string;
  name: string;
  email: string;
  countryCode?: string;
  mobile?: string;
  country?: string;
  quantity?: string;
  unit?: string;
  purpose?: "reselling" | "end_use";
  productOrService?: string;
  requirementDetails: string;
  locale: Locale;
};

export type CompanyInfo = {
  name: string;
  tagline: LocalizedString;
  address: LocalizedString;
  phone: string;
  email: string;
  whatsapp: string;
  businessHours: LocalizedString;
  mapLat?: number;
  mapLng?: number;
  social?: { linkedin?: string; facebook?: string };
};
