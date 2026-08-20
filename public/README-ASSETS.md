# A3ZRH public assets

## Logo

Place your logo at:

```
/public/a3zh-logo.png
```

Then update `src/components/layout/Logo.tsx` to use `/a3zh-logo.png`.

A temporary SVG placeholder (`a3zrh-logo.png`) is used until you add the PNG.

## Product images

```
/public/images/products/{product-slug}-1.jpg
/public/images/products/{product-slug}-2.jpg
/public/images/categories/{category-slug}.jpg
```

Until real images are added, the site uses `/images/placeholder-product.svg`.

Update image paths in `data/products.ts` and `data/categories.ts`.
