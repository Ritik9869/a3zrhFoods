# A3ZRH Data Model

## Product

```typescript
type Product = {
  id: string;
  slug: string;
  name: LocalizedString;       // { en, fr, de, hi }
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
```

**Source:** `data/products.ts`

## Category

```typescript
type Category = {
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
```

**Source:** `data/categories.ts`

## Company

**Source:** `data/company.ts` — `companyInfo`, `whyChooseUs`, `aboutContent`

## Testimonials

**Source:** `data/testimonials.ts` — `demo: true` flag on placeholder quotes

## Enquiry payload (API)

**Source:** `src/types/index.ts` — submitted to `POST /api/enquiries`

## UI translations

**Source:** `locales/en.json`, `fr.json`, `de.json`, `hi.json`

Not product data — navigation, forms, labels, messages.

## Helpers

**Source:** `src/lib/catalog.ts` — search, filter, pagination, sort
