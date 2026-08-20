export type GalleryCategory =
  | "products"
  | "categories"
  | "packaging"
  | "all";

export type GalleryItem = {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "all">;
  image: string;
  alt: string;
  span?: "normal" | "wide" | "tall" | "hero";
};

/** Gallery items sourced from existing project assets only */
export const galleryItems: GalleryItem[] = [
  {
    id: "gal-classic-rice",
    title: "India Gate Classic Rice",
    category: "products",
    image: "/images/branded/classic-rice.webp",
    alt: "India Gate Classic basmati rice product",
    span: "hero",
  },
  {
    id: "gal-golden-sella",
    title: "Golden Sella Rice",
    category: "products",
    image: "/images/branded/golden-sella-rice.png",
    alt: "Golden sella basmati rice product",
    span: "tall",
  },
  {
    id: "gal-tea-premium",
    title: "Tata Tea Premium",
    category: "products",
    image: "/images/branded/tea-premium.webp",
    alt: "Tata Tea Premium product",
    span: "normal",
  },
  {
    id: "gal-maggi",
    title: "Maggi Products",
    category: "products",
    image: "/images/branded/maggi-products.webp",
    alt: "Maggi instant foods product range",
    span: "wide",
  },
  {
    id: "gal-aashirvaad",
    title: "Aashirvaad Products",
    category: "products",
    image: "/images/branded/aashirvaad-products.webp",
    alt: "Aashirvaad staples product range",
    span: "normal",
  },
  {
    id: "gal-parle",
    title: "Parle Candies",
    category: "products",
    image: "/images/branded/parle-candies.webp",
    alt: "Parle confectionery products",
    span: "normal",
  },
  {
    id: "gal-cat-rice",
    title: "Rice & Staples",
    category: "categories",
    image: "/images/categories/rice-staples.svg",
    alt: "Rice and staples category",
    span: "wide",
  },
  {
    id: "gal-cat-spices",
    title: "Spices & Masalas",
    category: "categories",
    image: "/images/categories/spices-masalas.svg",
    alt: "Spices and masalas category",
    span: "normal",
  },
  {
    id: "gal-cat-snacks",
    title: "Snacks",
    category: "categories",
    image: "/images/categories/snacks.svg",
    alt: "Snacks category",
    span: "tall",
  },
  {
    id: "gal-cat-tea",
    title: "Tea & Beverages",
    category: "categories",
    image: "/images/categories/tea-beverages.svg",
    alt: "Tea and beverages category",
    span: "normal",
  },
  {
    id: "gal-cat-instant",
    title: "Instant Foods",
    category: "categories",
    image: "/images/categories/instant-foods.svg",
    alt: "Instant foods category",
    span: "normal",
  },
  {
    id: "gal-cat-biscuits",
    title: "Biscuits & Confectionery",
    category: "categories",
    image: "/images/categories/biscuits-confectionery.svg",
    alt: "Biscuits and confectionery category",
    span: "hero",
  },
];

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "products", label: "Products" },
  { id: "categories", label: "Categories" },
  { id: "packaging", label: "Packaging" },
];

export function getGalleryItems(category: GalleryCategory = "all") {
  if (category === "all") return galleryItems;
  return galleryItems.filter((item) => item.category === category);
}
