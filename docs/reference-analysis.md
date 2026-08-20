# Reference Website Analysis — ahuja-impex.com

> **Reference only.** This document analyses UX/information architecture for A3ZRH. No proprietary code or branding was copied.

## A. Global Structure

- B2B export-oriented product catalogue website
- Homepage-driven discovery → category/product pages → enquiry conversion
- Multilingual (EN, FR, DE, HI) with language selector
- Heavy emphasis on **quotation/enquiry** rather than e-commerce checkout

## B. Header

- Top utility/contact strip (location, phone)
- Logo + horizontal navigation
- Products menu with deep category tree
- Language selector + enquiry CTA

## C. Navigation

Primary items observed:
- Home, About Us, Products (mega tree), Contact Us

Product tree includes nested categories (Diwali Items, Snack Foods, Food Factory Products, etc.)

## D. Mega / Dropdown Menus

- Desktop: hover/click dropdown with categories + subcategories + "View All"
- Mobile: collapsible nested lists

## E. Hero Area

- Banner with company positioning
- Product imagery carousel/slider feel
- CTAs toward catalogue and enquiry

## F. Product Carousels

- Featured products on homepage
- Horizontal scroll or slider patterns

## G. Product Category Sections

- Large category cards ("Ahuja Products", "Food Factory Products")
- "View all" links to category listing

## H. About Section

- Company introduction on homepage
- Who We Are / What We Offer / Why Us sub-sections
- Link to full About page

## I. Why Us / Company Features

- Trust signals: export markets, quality, experience
- Icon or bullet feature blocks

## J. Testimonials

- Rotating customer quotes on homepage
- Name + short review text

## K. Contact Information

- Address, phone, email in footer and contact strip
- India-based business address format

## L. Quick Enquiry

- Modal or slide-out form accessible globally
- Fields: product/service, quantity, contact details

## M. Product Enquiry

- Product detail pages include dedicated enquiry form
- Pre-filled product name
- Purpose: reselling vs end use
- Quantity + unit fields

## N. WhatsApp CTA

- Floating WhatsApp button
- Chat initiation with pre-filled message

## O. Footer

- Multi-column: company, links, products, legal, contact, languages
- Copyright notice

## P. Language Switching

- Four languages: English, French, German, Hindi
- Persists across navigation

## Q. Product Listing

- Grid of products within categories
- Filter/search patterns on catalogue pages

## R. Product Detail

- Large image area + thumbnails
- Specifications table
- Product details text
- Enquiry form adjacent or below

## S. Mobile Responsiveness

- Collapsible navigation
- Stacked product cards
- Touch-friendly CTAs

## T. Button Behavior

- View Details → product page
- Get Quote / Enquiry → form
- View All → category listing

## U. Form Behavior

- Validation on required fields
- Success confirmation message after submit
- Country selector on forms

## V. SEO Structure

- Clean URLs per product/category
- Meta titles per page
- Internal linking via nav + breadcrumbs

## W. Internal Linking

- Category → subcategory → product
- Footer category links
- Homepage featured products → detail pages

---

## A3ZRH Implementation Notes

| Reference pattern | A3ZRH implementation |
|-------------------|---------------------|
| Product mega menu | Data-driven from `data/categories.ts` |
| Multilingual UI | `next-intl` + `locales/*.json` |
| Product translations | `LocalizedString` on product fields |
| Enquiry forms | `EnquiryForm` + `POST /api/enquiries` |
| WhatsApp | `WhatsAppButton` + `NEXT_PUBLIC_WHATSAPP_NUMBER` |
| Demo catalogue | `data/products.ts` — replace anytime |
| Branding | A3ZRH logo at `/public/a3zh-logo.png` (or `.svg` placeholder) |
