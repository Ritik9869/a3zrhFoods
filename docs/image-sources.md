# A3ZRH Image Sources

> **Important:** All product images marked `temporary: true` must be replaced with A3ZRH-approved/licensed assets before production launch.

## Status Legend

| Status | Meaning |
|--------|---------|
| TEMP PLACEHOLDER | Development SVG — replace before production |
| PENDING | A3ZRH to supply approved asset |
| APPROVED | Licensed for website use |

## Branded Product Images

| Product | Local File | Source | License/Usage | Temporary? | Replacement Required? |
|---------|-----------|--------|---------------|------------|----------------------|
| India Gate Classic Rice | `/images/branded/classic-rice.webp` | indiagatefoods.com | Official pack shot | No | No |
| India Gate Golden Sella Rice | `/images/branded/golden-sella-rice.png` | Retail product image | Official-style pack | No | No |
| Tata Tea Premium | `/images/branded/tea-premium.webp` | thedesifood.com product listing | Pack shot | No | No |
| Tata Tea Gold | `/images/branded/gold.webp` | thedesifood.com product listing | Pack shot | No | No |
| Tata Tea Agni | `/images/branded/agni.webp` | thedesifood.com product listing | Pack shot | No | No |
| Rajdhani SMD Poha | `/images/branded/smd-poha.jpg` | Zepto product listing (Rajdhani Thick Poha pack) | Retail pack shot — confirm SMD SKU with A3ZRH | No | Yes |
| Rajdhani Besan | `/images/branded/besan.webp` | rajdhanifoods.com (Barik Besan) | Official pack shot | No | No |
| Maggi Products | `/images/branded/maggi-products.webp` | thedesifood.com (2-Min Masala Noodles) | Pack shot | No | No |
| Aashirvaad Products | `/images/branded/aashirvaad-products.webp` | thedesifood.com (Select Sharbati Atta) | Pack shot | No | No |
| YiPPee! Products | `/images/branded/yippee-products.webp` | thedesifood.com product listing | Pack shot | No | No |
| Parle Candies | `/images/branded/parle-candies.webp` | thedesifood.com (Melody Chocolaty) | Pack shot | No | No |

## Branded Category Images

Located in `/public/images/categories/{slug}.svg`

| Category | Local File | Source | License/Usage | Temporary? |
|----------|-----------|--------|---------------|------------|
| Rice & Staples | `/images/categories/rice-staples.svg` | Generated editorial gradient | Development only | Yes |
| Tea & Beverages | `/images/categories/tea-beverages.svg` | Generated editorial gradient | Development only | Yes |
| Spices & Masalas | `/images/categories/spices-masalas.svg` | Generated editorial gradient | Development only | Yes |
| Snacks | `/images/categories/snacks.svg` | Generated editorial gradient | Development only | Yes |
| Biscuits & Confectionery | `/images/categories/biscuits-confectionery.svg` | Generated editorial gradient | Development only | Yes |
| Instant Foods | `/images/categories/instant-foods.svg` | Generated editorial gradient | Development only | Yes |
| Pulses & Flour | `/images/categories/pulses-flour.svg` | Generated editorial gradient | Development only | Yes |
| Sauces & Pickles | `/images/categories/pickles-sauces.svg` | Generated editorial gradient | Development only | Yes |
| Edible Oils | `/images/categories/edible-oils.svg` | Generated editorial gradient | Development only | Yes |
| Personal Care | `/images/categories/personal-care.svg` | Generated editorial gradient | Development only | Yes |
| Organic & Wellness | `/images/categories/healthcare-wellness.svg` | Generated editorial gradient | Development only | Yes |
| Coffee | `/images/categories/coffee.svg` | Generated editorial gradient | Development only | Yes |
| Household & Consumer | `/images/categories/other-fmcg.svg` | Generated editorial gradient | Development only | Yes |

**Fallback:** `CategoryImage` component shows gradient + category name if image fails to load.

## Category Placeholders (legacy)

Located in `/public/images/products/{category}/placeholder.svg`

Used when brand-level or category-level imagery is needed before SKU-specific photos exist.

## Third-Party Brand Logos

Expected at `/public/brands/{slug}.png` (or `.webp` / official `.svg`).

| Status | Notes |
|--------|-------|
| PENDING | Official licensed logos not yet supplied — carousel shows neutral placeholders |
| Path in data | `data/brands.ts` → `logo: "/brands/{slug}.png"` |

To add official assets:
1. Obtain licensed logo from brand owner or approved media kit
2. Save as `/public/brands/{slug}.png` (transparent background recommended)
3. Confirm path in `data/brands.ts` matches filename
4. Logos render automatically via `BrandLogoImage` — no code change needed if slug matches
5. Update this document

**Display rules:** `object-fit: contain`, normalized max-height, natural width. Never stretch or crop.

**Legal note:** Third-party logos are trademarks. Do not alter official logo artwork.

## A3ZRH Logo Assets

| Asset | Path | Status |
|-------|------|--------|
| Primary logo | `/branding/a3zrh-logo.png` | APPROVED (A3ZRH brand) |
| Light logo | `/branding/a3zrh-logo.png` | APPROVED |
| Mark | `/branding/a3zrh-mark.png` | APPROVED |
| Favicon | `/branding/a3zrh-favicon.png` | APPROVED |
| OG image | `/branding/og-image.svg` | APPROVED (replace with PNG for social if needed) |

## Image Workflow for New Products

1. Confirm exact SKU with A3ZRH
2. Obtain approved product photograph or licensed asset
3. Optimize (WebP/AVIF, max ~1200px longest side)
4. Save to `/public/images/branded/{slug}.webp`
5. Update `data/branded-products.ts` images array
6. Add row to this document with source and license status
7. Set `temporary: false` in metadata

## Legal Requirement

Do not use scraped Google Images or unlicensed packaging photos in production. When in doubt, use placeholder and document as pending replacement.
