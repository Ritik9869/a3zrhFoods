# A3ZRH Brand Visual Analysis

## Current State (Before Redesign)

- Generic blue/amber/green palette not aligned with export-house positioning
- Playfair + Inter pairing felt editorial but not distinctly A3ZRH
- Hero was left-aligned text on flat primary blue — no trade visual language
- Product/brand cards were functional but not premium
- Missing branded product imagery; broken `/images/branded/*.jpg` references
- Logo was a basic placeholder SVG
- Footer was light — did not reinforce corporate export identity

## Problems Identified

1. No recognizable A3ZRH visual identity
2. Homepage did not lead with branded FMCG sourcing story
3. Missing trust/value strip for B2B buyers
4. No global export narrative section
5. Product images missing or broken
6. Third-party brand logos referenced but not present
7. Design tokens scattered in CSS without full system

## Proposed A3ZRH Visual Direction

**Personality:** Professional · Global · Trustworthy · Modern · Premium · Reliable

**Positioning:** International export/sourcing partner for branded FMCG — not a retail shop.

## Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Primary (Deep Navy) | `#0B1F33` | Header, hero, footer, headings |
| Secondary (Teal) | `#087F8C` | Links, accents, icons |
| Accent (Emerald) | `#0E8F73` | Primary CTAs |
| Gold | `#D6A84F` | Sparingly — eyebrows, highlights |
| Background | `#F7F8F6` | Page background |
| Surface | `#FFFFFF` | Cards |
| Text | `#16212B` | Body |
| Muted | `#66737F` | Secondary text |

## Typography

- **Primary family:** Manrope (geometric, modern, professional)
- **Headings:** Bold/extrabold, tight tracking
- **Body:** Regular/medium, comfortable line height
- **Eyebrows:** Uppercase, wide letter-spacing

## Logo Direction

Integrated mark combining:
- Globe arc (latitude line)
- Forward trade arrow
- Geometric triangle (movement/growth)
- Connection nodes

Wordmark: **A3ZRH** — geometric sans, wide letter-spacing

Assets in `/public/branding/`

## Image Strategy

- **Production:** A3ZRH-approved/licensed product photography only
- **Development:** Premium SVG placeholders marked `TEMPORARY — REPLACE BEFORE PRODUCTION`
- Consistent 4:5 aspect ratio for product cards
- `object-contain` — no packaging distortion
- Documented in `/docs/image-sources.md`

## UI Style

- Generous whitespace
- Editorial section headings with numbered eyebrows (`01 / BRANDED PRODUCTS`)
- Subtle trade grid and route lines in hero/global sections
- Card hover: slight elevation + border accent (no aggressive animation)
- Navy footer with light logo
- Sticky header with compact height

## Responsive Behavior

- Hero stacks on mobile; visual grid hidden below `lg`
- 2-column product grid on mobile where appropriate
- Trust strip: 1→2→4 columns
- Brand cards: 1→2→4 columns

## Implementation Status

- [x] Design tokens in `globals.css` + `tailwind.config.ts`
- [x] Manrope typography
- [x] A3ZRH logo suite (SVG)
- [x] Homepage visual flow redesigned
- [x] Product image placeholders + fallback component
- [ ] Replace all temporary images with licensed assets (A3ZRH action required)
- [ ] Add third-party brand logos where permitted (A3ZRH action required)
