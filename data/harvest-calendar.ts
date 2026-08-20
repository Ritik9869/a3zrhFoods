export type HarvestStatus =
  | "harvest"
  | "best-buy"
  | "available"
  | "off-season";

export type HarvestProduct = {
  id: string;
  name: string;
  categorySlug: string;
  /** 12 months: Jan–Dec */
  months: HarvestStatus[];
};

export const harvestMonths = [
  "JAN", "FEB", "MAR", "APR", "MAY", "JUN",
  "JUL", "AUG", "SEP", "OCT", "NOV", "DEC",
] as const;

export const harvestStatusLegend: {
  id: HarvestStatus;
  label: string;
  description: string;
  colorClass: string;
}[] = [
  {
    id: "harvest",
    label: "Harvest Season",
    description: "Peak harvest period for fresh sourcing",
    colorClass: "bg-emerald-500",
  },
  {
    id: "best-buy",
    label: "Best Buying Window",
    description: "Optimal time to secure competitive pricing",
    colorClass: "bg-orange",
  },
  {
    id: "available",
    label: "Available / In Stock",
    description: "Steady supply through A3ZRH catalogue",
    colorClass: "bg-secondary",
  },
  {
    id: "off-season",
    label: "Off Season",
    description: "Limited seasonal availability",
    colorClass: "bg-border",
  },
];

/**
 * Seasonal sourcing guide aligned with A3ZRH catalogue categories.
 * General industry windows — not fabricated company-specific claims.
 */
export const harvestProducts: HarvestProduct[] = [
  {
    id: "basmati-rice",
    name: "Basmati Rice",
    categorySlug: "rice-staples",
    months: ["off-season", "off-season", "available", "harvest", "harvest", "best-buy", "best-buy", "harvest", "harvest", "available", "available", "off-season"],
  },
  {
    id: "chana-dal",
    name: "Chana Dal",
    categorySlug: "pulses-flour",
    months: ["available", "available", "harvest", "harvest", "best-buy", "best-buy", "available", "available", "harvest", "harvest", "best-buy", "available"],
  },
  {
    id: "turmeric",
    name: "Turmeric",
    categorySlug: "spices-masalas",
    months: ["available", "available", "harvest", "harvest", "best-buy", "best-buy", "available", "available", "harvest", "harvest", "best-buy", "available"],
  },
  {
    id: "cumin",
    name: "Cumin",
    categorySlug: "spices-masalas",
    months: ["available", "harvest", "harvest", "best-buy", "best-buy", "available", "available", "off-season", "harvest", "harvest", "best-buy", "available"],
  },
  {
    id: "red-chilli",
    name: "Red Chilli",
    categorySlug: "spices-masalas",
    months: ["available", "available", "harvest", "harvest", "best-buy", "best-buy", "available", "available", "harvest", "harvest", "best-buy", "available"],
  },
  {
    id: "black-pepper",
    name: "Black Pepper",
    categorySlug: "spices-masalas",
    months: ["harvest", "harvest", "best-buy", "available", "available", "off-season", "harvest", "harvest", "best-buy", "available", "available", "harvest"],
  },
  {
    id: "tea",
    name: "Tea",
    categorySlug: "tea-beverages",
    months: ["off-season", "harvest", "harvest", "best-buy", "best-buy", "available", "available", "harvest", "harvest", "best-buy", "best-buy", "available"],
  },
  {
    id: "snacks",
    name: "Snacks & Namkeen",
    categorySlug: "snacks",
    months: ["available", "available", "available", "available", "available", "available", "available", "available", "available", "available", "available", "available"],
  },
];
