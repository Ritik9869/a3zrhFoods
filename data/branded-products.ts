import type { BrandedProduct } from "@/types/branded";
import type { LocalizedString } from "@/types";

const L = (en: string, fr: string, de: string, hi: string): LocalizedString => ({
  en,
  fr,
  de,
  hi,
});

const avail = L(
  "Available for enquiry",
  "Disponible sur demande",
  "Auf Anfrage verfügbar",
  "पूछताछ पर उपलब्ध"
);

function bp(
  id: string,
  slug: string,
  brandId: string,
  categoryId: string,
  name: LocalizedString,
  opts?: Partial<
    Pick<
      BrandedProduct,
      | "subcategoryId"
      | "description"
      | "shortDescription"
      | "images"
      | "packSize"
      | "unit"
      | "featured"
      | "tags"
      | "comingSoon"
    >
  >
): BrandedProduct {
  return {
    id,
    slug,
    brandId,
    categoryId,
    name,
    images: opts?.images ?? [`/images/branded/${slug}.svg`],
    availableForEnquiry: true,
    active: true,
    description: opts?.description ?? avail,
    shortDescription: opts?.shortDescription,
    ...opts,
  };
}

/** Confirmed products only — no fabricated SKUs or prices */
export const brandedProducts: BrandedProduct[] = [
  // India Gate
  bp("bp-ig-classic", "classic-rice", "brand-india-gate", "rice-staples", L("Classic Rice", "Riz Classic", "Classic Rice", "क्लासिक राइस"), {
    featured: true,
    subcategoryId: "rice",
    images: ["/images/branded/classic-rice.webp"],
    shortDescription: L("India Gate Classic Rice — available at best price on enquiry.", "India Gate Classic Rice — meilleur prix sur demande.", "India Gate Classic Rice — bester Preis auf Anfrage.", "India Gate Classic Rice — पूछताछ पर सर्वोत्तम मूल्य।"),
    tags: ["rice", "basmati", "india gate", "classic"],
    unit: "Bags",
  }),
  bp("bp-ig-golden-sella", "golden-sella-rice", "brand-india-gate", "rice-staples", L("Golden Sella Rice", "Riz Golden Sella", "Golden Sella Rice", "गोल्डन सेला राइस"), {
    featured: true,
    subcategoryId: "rice",
    images: ["/images/branded/golden-sella-rice.png"],
    shortDescription: L("India Gate Golden Sella Rice — available at best price on enquiry.", "India Gate Golden Sella Rice — meilleur prix sur demande.", "India Gate Golden Sella Rice — bester Preis auf Anfrage.", "India Gate Golden Sella Rice — पूछताछ पर सर्वोत्तम मूल्य।"),
    tags: ["rice", "basmati", "india gate", "golden sella", "sella"],
    unit: "Bags",
  }),

  // Tata Consumer — Tea
  bp("bp-tc-premium", "tea-premium", "brand-tata-consumer", "tea-beverages", L("Tata Tea Premium", "Tata Tea Premium", "Tata Tea Premium", "Tata Tea Premium"), {
    featured: true,
    subcategoryId: "tea",
    images: ["/images/branded/tea-premium.webp"],
    tags: ["tea", "tata", "premium"],
    unit: "Boxes",
  }),
  bp("bp-tc-agni", "agni", "brand-tata-consumer", "tea-beverages", L("Tata Tea Agni", "Tata Tea Agni", "Tata Tea Agni", "Tata Tea Agni"), {
    subcategoryId: "tea",
    images: ["/images/branded/agni.webp"],
    tags: ["tea", "tata", "agni"],
    unit: "Boxes",
  }),
  bp("bp-tc-gold", "gold", "brand-tata-consumer", "tea-beverages", L("Tata Tea Gold", "Tata Tea Gold", "Tata Tea Gold", "Tata Tea Gold"), {
    featured: true,
    subcategoryId: "tea",
    images: ["/images/branded/gold.webp"],
    tags: ["tea", "tata", "gold"],
    unit: "Boxes",
  }),

  // Rajdhani
  bp("bp-rj-poha", "smd-poha", "brand-rajdhani", "pulses-flour", L("Rajdhani SMD Poha", "Rajdhani SMD Poha", "Rajdhani SMD Poha", "Rajdhani SMD Poha"), {
    subcategoryId: "poha",
    images: ["/images/branded/smd-poha.jpg"],
    tags: ["poha", "rajdhani"],
    unit: "Bags",
  }),
  bp("bp-rj-besan", "besan", "brand-rajdhani", "pulses-flour", L("Rajdhani Besan", "Rajdhani Besan", "Rajdhani Besan", "Rajdhani Besan"), {
    subcategoryId: "besan",
    images: ["/images/branded/besan.webp"],
    tags: ["besan", "rajdhani", "flour"],
    unit: "Bags",
  }),

  // Nestlé / Maggi — range placeholder, no fabricated SKUs
  bp("bp-maggi-range", "maggi-products", "brand-maggi", "instant-foods", L("Maggi Products", "Produits Maggi", "Maggi Produkte", "Maggi उत्पाद"), {
    subcategoryId: "noodles",
    shortDescription: L(
      "Maggi noodles and related products — contact us for the full range.",
      "Nouilles Maggi et produits associés — contactez-nous pour la gamme complète.",
      "Maggi-Nudeln und verwandte Produkte — kontaktieren Sie uns für das Sortiment.",
      "Maggi नूडल्स और संबंधित उत्पाद — पूरी रेंज के लिए संपर्क करें।"
    ),
    images: ["/images/branded/maggi-products.webp"],
    tags: ["maggi", "nestle", "noodles", "instant"],
    comingSoon: false,
    unit: "Cartons",
  }),

  // ITC sub-brands — placeholders for confirmed brands
  bp("bp-aashirvaad-range", "aashirvaad-products", "brand-aashirvaad", "pulses-flour", L("Aashirvaad Products", "Produits Aashirvaad", "Aashirvaad Produkte", "आशीर्वाद उत्पाद"), {
    shortDescription: L("Atta, besan and staples — products to be added.", "Atta, besan et produits de base — produits à ajouter.", "Atta, Besan und Grundnahrungsmittel — Produkte folgen.", "आटा, बेसन और स्टेपल — उत्पाद जोड़े जाएंगे।"),
    images: ["/images/branded/aashirvaad-products.webp"],
    tags: ["aashirvaad", "itc", "atta"],
    comingSoon: true,
    unit: "Bags",
  }),
  bp("bp-yippee-range", "yippee-products", "brand-yippee", "instant-foods", L("YiPPee! Products", "Produits YiPPee!", "YiPPee! Produkte", "YiPPee! उत्पाद"), {
    shortDescription: L("Noodles and instant foods — products to be added.", "Nouilles et aliments instantanés — produits à ajouter.", "Nudeln und Instant-Lebensmittel — Produkte folgen.", "नूडल्स और इंस्टेंट फ़ूड — उत्पाद जोड़े जाएंगे।"),
    images: ["/images/branded/yippee-products.webp"],
    tags: ["yippee", "itc", "noodles"],
    comingSoon: true,
    unit: "Cartons",
  }),

  // Parle — candies structure
  bp("bp-parle-candies", "parle-candies", "brand-parle", "biscuits-confectionery", L("Parle Candies", "Bonbons Parle", "Parle Bonbons", "Parle कैंडी"), {
    subcategoryId: "candies",
    shortDescription: L(
      "Parle confectionery and candies — individual SKUs to be added.",
      "Confiserie et bonbons Parle — références individuelles à ajouter.",
      "Parle Süßwaren und Bonbons — einzelne SKUs folgen.",
      "Parle कन्फेक्शनरी और कैंडी — अलग SKU जोड़े जाएंगे।"
    ),
    images: ["/images/branded/parle-candies.webp"],
    tags: ["parle", "candy", "candies", "confectionery"],
    comingSoon: true,
    unit: "Boxes",
  }),
];

export function getBrandedProductBySlug(brandSlug: string, productSlug: string) {
  const brand = brandedProducts.find(
    (p) => p.slug === productSlug && p.active
  );
  if (!brand) return undefined;
  return brand;
}

export function getBrandedProductsByBrandId(brandId: string) {
  return brandedProducts.filter((p) => p.brandId === brandId && p.active);
}

export function getFeaturedBrandedProducts() {
  return brandedProducts.filter((p) => p.featured && p.active);
}

export function getBrandedProductById(id: string) {
  return brandedProducts.find((p) => p.id === id && p.active);
}

export function countProductsByBrandId(brandId: string) {
  return brandedProducts.filter((p) => p.brandId === brandId && p.active).length;
}
