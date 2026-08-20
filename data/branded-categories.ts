import type { BrandedCategory } from "@/types/branded";
import type { LocalizedString } from "@/types";

const L = (en: string, fr: string, de: string, hi: string): LocalizedString => ({
  en,
  fr,
  de,
  hi,
});

function cat(
  id: string,
  slug: string,
  name: LocalizedString,
  shortDescription: LocalizedString,
  order: number,
  opts?: { featured?: boolean; gradientFrom?: string; gradientTo?: string }
): BrandedCategory {
  return {
    id,
    slug,
    name,
    shortDescription,
    image: `/images/categories/${slug}.svg`,
    gradientFrom: opts?.gradientFrom ?? "#0B1F33",
    gradientTo: opts?.gradientTo ?? "#087F8C",
    order,
    active: true,
    featured: opts?.featured,
  };
}

export const brandedCategories: BrandedCategory[] = [
  cat("bc-rice-staples", "rice-staples", L("Rice & Staples", "Riz et produits de base", "Reis & Grundnahrungsmittel", "चावल और स्टेपल"), L("Rice, flour, pulses and everyday staples.", "Riz, farine, légumineuses et produits de base.", "Reis, Mehl, Hülsenfrüchte und Grundnahrungsmittel.", "चावल, आटा, दाल और रोज़मर्रा के स्टेपल।"), 1, { featured: true, gradientFrom: "#1a3a2a", gradientTo: "#0E8F73" }),
  cat("bc-tea-beverages", "tea-beverages", L("Tea & Beverages", "Thé et boissons", "Tee & Getränke", "चाय और पेय"), L("Premium tea and beverage products.", "Thé premium et boissons.", "Premium-Tee und Getränke.", "प्रीमियम चाय और पेय उत्पाद।"), 2, { featured: true, gradientFrom: "#3d2a1a", gradientTo: "#8B6914" }),
  cat("bc-spices-masalas", "spices-masalas", L("Spices & Masalas", "Épices et masalas", "Gewürze & Masalas", "मसाले और मसाला"), L("Spices, masalas and seasonings.", "Épices, masalas et assaisonnements.", "Gewürze, Masalas und Würzmittel.", "मसाले, मसाला और सीज़निंग।"), 3, { featured: true, gradientFrom: "#4a2010", gradientTo: "#C45C26" }),
  cat("bc-snacks", "snacks", L("Snacks", "Snacks", "Snacks", "स्नैक"), L("Packaged snacks and namkeen.", "Snacks emballés et namkeen.", "Verpackte Snacks und Namkeen.", "पैकaged स्नैक और नमकीन।"), 4, { featured: true, gradientFrom: "#2a2040", gradientTo: "#6B4FA0" }),
  cat("bc-biscuits-confectionery", "biscuits-confectionery", L("Biscuits & Confectionery", "Biscuits et confiserie", "Kekse & Süßwaren", "बिस्कुट और कन्फेक्शनरी"), L("Biscuits, chocolates and confectionery.", "Biscuits, chocolats et confiserie.", "Kekse, Schokolade und Süßwaren.", "बिस्कुट, चॉकलेट और कन्फेक्शनरी।"), 5, { featured: true, gradientFrom: "#3d2018", gradientTo: "#A0522D" }),
  cat("bc-instant-foods", "instant-foods", L("Instant Foods", "Aliments instantanés", "Instant-Lebensmittel", "इंस्टेंट फ़ूड"), L("Noodles, instant meals and ready foods.", "Nouilles, plats instantanés.", "Nudeln und Instant-Gerichte.", "नूडल्स और इंस्टेंट फ़ूड।"), 6, { featured: true, gradientFrom: "#1a2840", gradientTo: "#087F8C" }),
  cat("bc-pulses-flour", "pulses-flour", L("Pulses & Flour", "Légumineuses et farine", "Hülsenfrüchte & Mehl", "दाल और आटा"), L("Dal, besan, atta and flour products.", "Dal, besan, atta et farine.", "Dal, Besan, Atta und Mehl.", "दाल, बेसन, आटा और मैदा।"), 7, { featured: true, gradientFrom: "#3a3018", gradientTo: "#B8860B" }),
  cat("bc-pickles-sauces", "pickles-sauces", L("Sauces & Pickles", "Sauces et cornichons", "Saucen & Essiggurken", "सॉस और अचार"), L("Sauces, pickles and condiments.", "Sauces, cornichons et condiments.", "Saucen, Essiggurken und Gewürze.", "सॉस, अचार और कंडीमेंट।"), 8, { gradientFrom: "#402018", gradientTo: "#8B2500" }),
  cat("bc-edible-oils", "edible-oils", L("Edible Oils", "Huiles comestibles", "Speiseöle", "खाद्य तेल"), L("Cooking oils and edible oils.", "Huiles de cuisson.", "Speiseöle.", "खाना पकाने के तेल।"), 9, { gradientFrom: "#3a3010", gradientTo: "#D4A017" }),
  cat("bc-personal-care", "personal-care", L("Personal Care", "Soins personnels", "Körperpflege", "व्यक्तिगत देखभाल"), L("Personal care and hygiene products.", "Soins personnels et hygiène.", "Körperpflege und Hygiene.", "व्यक्तिगत देखभाल उत्पाद।"), 10, { featured: true, gradientFrom: "#1a3040", gradientTo: "#4A90A4" }),
  cat("bc-healthcare-wellness", "healthcare-wellness", L("Organic & Wellness", "Bio et bien-être", "Bio & Wellness", "ऑर्गेनिक और वेलनेस"), L("Organic, herbal and wellness products.", "Produits bio, herbal et bien-être.", "Bio-, Kräuter- und Wellnessprodukte.", "ऑर्गेनिक और वेलनेस उत्पाद।"), 11, { gradientFrom: "#1a4028", gradientTo: "#2E8B57" }),
  cat("bc-coffee", "coffee", L("Coffee", "Café", "Kaffee", "कॉफ़ी"), L("Premium coffee products.", "Produits de café premium.", "Premium-Kaffeeprodukte.", "प्रीमियम कॉफ़ी उत्पाद।"), 12, { gradientFrom: "#2a1810", gradientTo: "#6F4E37" }),
  cat("bc-other-fmcg", "other-fmcg", L("Household & Consumer Products", "Produits ménagers et de consommation", "Haushalts- & Konsumgüter", "घरेलू और उपभोक्ता उत्पाद"), L("Household and general consumer FMCG.", "Produits ménagers et FMCG.", "Haushalts- und Konsumgüter.", "घरेलू और उपभोक्ता FMCG।"), 13, { gradientFrom: "#1a2848", gradientTo: "#4A5568" }),
];

export function getBrandedCategoryBySlug(slug: string) {
  return brandedCategories.find((c) => c.slug === slug);
}

export function getFeaturedBrandedCategories(limit = 8) {
  return brandedCategories
    .filter((c) => c.active && c.featured)
    .sort((a, b) => a.order - b.order)
    .slice(0, limit);
}

export function getAllBrandedCategories() {
  return brandedCategories.filter((c) => c.active).sort((a, b) => a.order - b.order);
}
