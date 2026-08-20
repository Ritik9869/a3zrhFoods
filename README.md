# A3ZRH Website

Professional B2B export product catalogue for **A3ZRH foods and institution** — inspired by modern export catalogue UX, implemented as an original Next.js application.

## Quick start

```bash
cd /Users/ritikagarwal/Downloads/a3zh-website
cp .env.example .env.local
npm install
npm run dev
```

Open **http://localhost:3000** (redirects to `/en`).

## Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- next-intl (en, fr, de, hi)

## Project structure

```
a3zh-website/
├── data/                 # Editable catalogue & company data
│   ├── products.ts
│   ├── categories.ts
│   ├── company.ts
│   └── testimonials.ts
├── locales/              # UI translations
├── public/
│   ├── branding/
│   │   └── a3zrh-logo.png   # Official logo
│   └── images/
├── src/
│   ├── app/[locale]/     # Pages
│   ├── components/
│   └── lib/
└── docs/
```

## Customization

| What | Where |
|------|--------|
| Logo | `/public/branding/a3zrh-logo.png` |
| Company info | `data/company.ts` |
| Products | `data/products.ts` |
| Categories | `data/categories.ts` |
| UI text | `locales/*.json` |
| WhatsApp | `.env.local` → `NEXT_PUBLIC_WHATSAPP_NUMBER` |
| Product images | `/public/images/products/` |

## Documentation

- [Reference analysis](docs/reference-analysis.md)
- [Site map](docs/site-map.md)
- [Interaction map](docs/interaction-map.md)
- [Data model](docs/data-model.md)

## Build

```bash
npm run build
npm start
```

## Licence

Proprietary — A3ZRH.
