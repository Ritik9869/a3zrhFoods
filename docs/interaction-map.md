# A3ZRH Interaction Map

| Element | Location | Action | Destination / Behavior |
|---------|----------|--------|------------------------|
| Logo | Header | Click | `/[locale]/` |
| Home | Header nav | Click | `/[locale]/` |
| About Us | Header nav | Click | `/[locale]/about` |
| Products | Header nav | Hover/click | Dropdown mega menu |
| Category link | Products dropdown | Click | `/[locale]/category/[slug]` |
| View All (category) | Dropdown footer | Click | `/[locale]/category/[slug]` |
| Contact Us | Header nav | Click | `/[locale]/contact` |
| Send Enquiry | Header / utility bar | Click | Opens Quick Enquiry modal |
| Language selector | Header / footer | Change | Same page, new locale |
| Explore Products | Hero CTA | Click | `/[locale]/products` |
| Send Enquiry | Hero CTA | Click | Opens enquiry modal |
| Category card | Homepage | View Products | `/[locale]/category/[slug]` |
| Product card | Grid | View Details | `/[locale]/products/[slug]` |
| Get Best Quote | Product card | Click | Opens product enquiry modal |
| Product gallery thumb | Product detail | Click | Changes main image |
| Gallery zoom | Product detail | Click | Opens lightbox |
| Get Best Quote | Product detail | Click | Scroll/focus enquiry form |
| Chat on WhatsApp | Product detail / float | Click | `wa.me` with prefilled message |
| Search input | Products page | Type | Filters product grid |
| Category filter | Products page | Select | Filters grid |
| Clear filters | Products page | Click | Resets filters |
| Load more | Products page | Click | Loads next page |
| Breadcrumb | Inner pages | Click | Parent route |
| Footer quick links | Footer | Click | Respective routes |
| Footer product links | Footer | Click | Category/product routes |
| Privacy / Terms / Returns | Footer | Click | Policy pages |
| HTML Sitemap | Footer | Click | `/[locale]/sitemap` |
| Contact form | Contact page | Submit | `POST /api/enquiries` |
| Product enquiry form | Product detail | Submit | `POST /api/enquiries` |
| Mobile hamburger | Header (mobile) | Click | Opens off-canvas menu |
| ESC | Modal open | Key | Closes modal |

## Branded Products

| Element | Location | Action | Destination / Behavior |
|---------|----------|--------|------------------------|
| Branded Products | Products dropdown / mobile | Click | `/[locale]/products/branded-products` |
| Brand search | Branded landing | Type + submit | Filters brands/products; URL query params |
| Category pill | Branded landing | Click | Filters by category (`?category=`) |
| Brand filter | Sidebar / mobile drawer | Select | Filters by brand (`?brand=`) |
| Brand card | Branded landing | View Products | `/[locale]/products/branded-products/[brand-slug]` |
| Brand card | Branded landing | Send Enquiry | Opens quick enquiry modal |
| Product card | Brand page | View Details | `/[locale]/products/branded-products/[brand]/[product]` |
| Add to Enquiry | Product card / detail | Click | Adds to enquiry basket (localStorage) |
| Get Best Price | Product detail | Click | Adds product + navigates to `/[locale]/enquiry` |
| Enquiry List | Header | Click | `/[locale]/enquiry` |
| Floating enquiry button | All pages (when items > 0) | Click | `/[locale]/enquiry` |
| Submit bulk enquiry | Enquiry page | Submit | `POST /api/enquiries` (type: bulk) |
| WhatsApp (product) | Product detail | Click | `wa.me` with product + brand message |
| WhatsApp (bulk) | Enquiry page | Click | `wa.me` with selected products list |
| Send Bulk Enquiry | Branded landing CTA | Click | Opens enquiry modal |
| I'm looking for… | Branded landing | Select + Add | Adds selected product to enquiry list |

## Mobile behavior

- All navigation collapses into off-canvas menu
- Product categories expand inline
- Floating WhatsApp remains visible
- Forms stack single-column

## Disabled / placeholder

- Map embed shows placeholder until `mapLat`/`mapLng` configured in `data/company.ts`
- Legal pages marked as placeholder content
