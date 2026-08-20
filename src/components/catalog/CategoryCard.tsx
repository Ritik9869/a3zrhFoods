import Image from "next/image";
import { Link } from "@/i18n/navigation";
import type { Category } from "@/types";
import type { Locale } from "@/types";
import { getCategoryName } from "@/lib/catalog";
import { countProductsInCategory } from "@/lib/catalog";

export function CategoryCard({
  category,
  locale,
}: {
  category: Category;
  locale: Locale;
}) {
  const name = getCategoryName(category, locale);
  const count = countProductsInCategory(category.slug);

  return (
    <Link
      href={`/category/${category.slug}`}
      className="group overflow-hidden rounded-xl border border-border bg-surface shadow-card transition-shadow hover:shadow-cardHover"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-muted">
        <Image
          src={category.image}
          alt={name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-[rgb(var(--color-text))] group-hover:text-primary">{name}</h3>
        <p className="mt-1 text-sm text-muted line-clamp-2">{category.shortDescription[locale] || category.shortDescription.en}</p>
        {count > 0 ? (
          <p className="mt-2 text-xs text-muted">{count} products</p>
        ) : null}
      </div>
    </Link>
  );
}
