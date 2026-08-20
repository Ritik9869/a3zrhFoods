import { ProductCard } from "@/components/products/ProductCard";
import type { Product, Locale } from "@/types";

type Props = {
  products: Product[];
  locale: Locale;
  columns?: 2 | 3 | 4;
};

export function ProductGrid({ products, locale, columns = 4 }: Props) {
  if (products.length === 0) return null;

  const gridClass =
    columns === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : columns === 3
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

  return (
    <ul className={`grid gap-6 ${gridClass}`}>
      {products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} locale={locale} />
        </li>
      ))}
    </ul>
  );
}
