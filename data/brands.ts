import type { Brand } from "@/types/branded";
import type { LocalizedString } from "@/types";

const L = (en: string, fr: string, de: string, hi: string): LocalizedString => ({
  en,
  fr,
  de,
  hi,
});

function brand(
  id: string,
  slug: string,
  name: string,
  categoryIds: string[],
  opts?: Partial<
    Pick<
      Brand,
      | "parentCompanyId"
      | "parentBrandId"
      | "description"
      | "shortDescription"
      | "logo"
      | "featured"
      | "relatedBrandIds"
    >
  >
): Brand {
  return { id, slug, name, categoryIds, active: true, ...opts };
}

export const brands: Brand[] = [
  brand("brand-india-gate", "india-gate", "India Gate", ["rice-staples"], {
    featured: true,
    shortDescription: L("Premium basmati and rice products", "Produits de riz basmati premium", "Premium-Basmati- und Reisprodukte", "प्रीमियम बासमती और चावल उत्पाद"),
    relatedBrandIds: ["brand-kohinoor", "brand-daawat", "brand-fortune"],
    logo: "/images/brands/india-gate.png",
  }),
  brand("brand-kohinoor", "kohinoor", "Kohinoor", ["rice-staples"], {
    featured: true,
    shortDescription: L("Rice products", "Produits de riz", "Reisprodukte", "चावल उत्पाद"),
    relatedBrandIds: ["brand-india-gate", "brand-daawat"],
    logo: "/images/brands/kohinoor.png",
  }),
  brand("brand-daawat", "daawat", "Daawat", ["rice-staples"], {
    featured: true,
    shortDescription: L("Rice products", "Produits de riz", "Reisprodukte", "चावल उत्पाद"),
    relatedBrandIds: ["brand-india-gate", "brand-kohinoor"],
    logo: "/images/brands/daawat.png",
  }),
  brand("brand-pillsbury", "pillsbury", "Pillsbury", ["pulses-flour"], {
    shortDescription: L("Atta and flour products", "Atta et farine", "Atta und Mehlprodukte", "आटा और मैदा उत्पाद"),
    logo: "/images/brands/pillsbury.svg",
  }),
  brand("brand-tata-consumer", "tata-consumer", "Tata Consumer", ["tea-beverages"], {
    featured: true,
    parentCompanyId: "co-tata-consumer",
    shortDescription: L("Tea and beverages", "Thé et boissons", "Tee und Getränke", "चाय और पेय"),
    relatedBrandIds: ["brand-wagh-bakri", "brand-tetley", "brand-organic-india"],
    logo: "/images/brands/tata-consumer.png",
  }),
  brand("brand-tata-sampann", "tata-sampann", "Tata Sampann", ["pulses-flour", "spices-masalas"], {
    shortDescription: L("Pulses and spices", "Légumineuses et épices", "Hülsenfrüchte und Gewürze", "दाल और मसाले"),
    logo: "/images/brands/tata-sampann.png",
  }),
  brand("brand-mdh", "mdh", "MDH", ["spices-masalas"], {
    featured: true,
    shortDescription: L("Spices and masalas", "Épices et masalas", "Gewürze und Masalas", "मसाले और मसाला"),
    relatedBrandIds: ["brand-everest", "brand-catch", "brand-keya"],
    logo: "/images/brands/mdh.png",
  }),
  brand("brand-hul", "hul", "HUL / Hindustan Unilever", ["other-fmcg", "personal-care"], {
    parentCompanyId: "co-hul",
    shortDescription: L("Consumer and FMCG products", "Produits de consommation et FMCG", "Konsum- und FMCG-Produkte", "उपभोक्ता और FMCG उत्पाद"),
    logo: "/images/brands/hul-logo.png",
  }),
  brand("brand-rajdhani", "rajdhani", "Rajdhani", ["pulses-flour", "rice-staples"], {
    shortDescription: L("Poha, besan and staples", "Poha, besan et produits de base", "Poha, Besan und Grundnahrungsmittel", "पोहा, बेसन और स्टेपल"),
    logo: "/images/brands/rajdhani.png",
  }),
  brand("brand-catch", "catch", "Catch", ["spices-masalas"], {
    shortDescription: L("Spices and seasonings", "Épices et assaisonnements", "Gewürze und Würzmittel", "मसाले और सीज़निंग"),
    logo: "/images/brands/catch.png",
  }),
  brand("brand-everest", "everest", "Everest", ["spices-masalas"], {
    featured: true,
    shortDescription: L("Spices and masalas", "Épices et masalas", "Gewürze und Masalas", "मसाले और मसाला"),
    relatedBrandIds: ["brand-mdh", "brand-catch"],
    logo: "/images/brands/everest.png",
  }),
  brand("brand-cadbury", "cadbury", "Cadbury", ["biscuits-confectionery"], {
    shortDescription: L("Chocolates and confectionery", "Chocolats et confiserie", "Schokolade und Süßwaren", "चॉकलेट और कन्फेक्शनरी"),
    logo: "/images/brands/cadbury.png",
  }),
  brand("brand-nestle", "nestle", "Nestlé", ["instant-foods", "other-fmcg"], {
    featured: true,
    parentCompanyId: "co-nestle",
    shortDescription: L("Food and beverage brands", "Marques alimentaires et boissons", "Lebensmittel- und Getränkemarken", "खाद्य और पेय ब्रांड"),
    relatedBrandIds: ["brand-maggi"],
    logo: "/images/brands/nestle.png",
  }),
  brand("brand-maggi", "maggi", "Maggi", ["instant-foods"], {
    parentBrandId: "brand-nestle",
    parentCompanyId: "co-nestle",
    shortDescription: L("Instant noodles and foods", "Nouilles et aliments instantanés", "Instantnudeln und -lebensmittel", "इंस्टेंट नूडल्स और फ़ूड"),
    logo: "/images/brands/maggi.png",
  }),
  brand("brand-itc", "itc", "ITC", ["pulses-flour", "instant-foods", "other-fmcg"], {
    featured: true,
    parentCompanyId: "co-itc",
    shortDescription: L("Food and FMCG brands", "Marques alimentaires et FMCG", "Lebensmittel- und FMCG-Marken", "खाद्य और FMCG ब्रांड"),
    relatedBrandIds: ["brand-aashirvaad", "brand-yippee"],
    logo: "/images/brands/itc.png",
  }),
  brand("brand-aashirvaad", "aashirvaad", "Aashirvaad", ["pulses-flour"], {
    parentBrandId: "brand-itc",
    parentCompanyId: "co-itc",
    shortDescription: L("Atta, flour and staples", "Atta, farine et produits de base", "Atta, Mehl und Grundnahrungsmittel", "आटा, मैदा और स्टेपल"),
    logo: "/images/brands/aashirvaad.webp",
  }),
  brand("brand-yippee", "yippee", "YiPPee!", ["instant-foods"], {
    parentBrandId: "brand-itc",
    parentCompanyId: "co-itc",
    shortDescription: L("Noodles and instant foods", "Nouilles et aliments instantanés", "Nudeln und Instant-Lebensmittel", "नूडल्स और इंस्टेंट फ़ूड"),
    logo: "/images/brands/yippee.webp",
  }),
  brand("brand-bingo", "bingo", "Bingo!", ["snacks"], {
    shortDescription: L("Snacks and namkeen", "Snacks et namkeen", "Snacks und Namkeen", "स्नैक और नमकीन"),
    logo: "/images/brands/bingo.png",
  }),
  brand("brand-lays", "lays", "Lay's", ["snacks"], {
    shortDescription: L("Chips and snacks", "Chips et snacks", "Chips und Snacks", "चिप्स और स्नैक"),
    logo: "/images/brands/lays.png",
  }),
  brand("brand-crax", "crax", "Crax", ["snacks"], {
    shortDescription: L("Snacks", "Snacks", "Snacks", "स्नैक"),
    logo: "/images/brands/crax.svg",
  }),
  brand("brand-wagh-bakri", "wagh-bakri", "Wagh Bakri", ["tea-beverages"], {
    featured: true,
    shortDescription: L("Tea products", "Produits de thé", "Teeprodukte", "चाय उत्पाद"),
    relatedBrandIds: ["brand-tata-consumer", "brand-tetley"],
    logo: "/images/brands/wagh-bakri.png",
  }),
  brand("brand-tops", "tops", "Tops", ["pickles-sauces"], {
    shortDescription: L("Pickles and sauces", "Cornichons et sauces", "Essiggurken und Saucen", "अचार और सॉस"),
    logo: "/images/brands/tops-logo.png",
  }),
  brand("brand-chings", "chings", "Ching's", ["pickles-sauces", "instant-foods"], {
    shortDescription: L("Sauces, noodles and instant foods", "Sauces, nouilles et aliments instantanés", "Saucen, Nudeln und Instant-Lebensmittel", "सॉस, नूडल्स और इंस्टेंट फ़ूड"),
    logo: "/images/brands/chings.png",
  }),
  brand("brand-tetley", "tetley", "Tetley", ["tea-beverages"], {
    shortDescription: L("Tea products", "Produits de thé", "Teeprodukte", "चाय उत्पाद"),
    relatedBrandIds: ["brand-tata-consumer", "brand-wagh-bakri"],
    logo: "/images/brands/tetley.png",
  }),
  brand("brand-organic-india", "organic-india", "Organic India", ["tea-beverages", "healthcare-wellness"], {
    shortDescription: L("Organic tea and wellness products", "Thé bio et bien-être", "Bio-Tee und Wellness", "ऑर्गेनिक चाय और वेलनेस"),
    relatedBrandIds: ["brand-tata-consumer", "brand-tetley"],
    logo: "/images/brands/organic-india.png",
  }),
  brand("brand-fortune", "fortune", "Fortune", ["edible-oils", "pulses-flour"], {
    shortDescription: L("Edible oils and food products", "Huiles comestibles et aliments", "Speiseöle und Lebensmittel", "खाद्य तेल और खाद्य उत्पाद"),
    relatedBrandIds: ["brand-india-gate", "brand-daawat"],
    logo: "/images/brands/fortune.png",
  }),
  brand("brand-godrej", "godrej", "Godrej", ["other-fmcg", "personal-care"], {
    shortDescription: L("Consumer and FMCG products", "Produits de consommation", "Konsumgüter", "उपभोक्ता उत्पाद"),
    logo: "/images/brands/godrej.png",
  }),
  brand("brand-cargill", "cargill", "Cargill", ["edible-oils", "other-fmcg"], {
    shortDescription: L("Food products and edible oils", "Produits alimentaires et huiles", "Lebensmittel und Speiseöle", "खाद्य उत्पाद और तेल"),
    logo: "/images/brands/cargill.png",
  }),
  brand("brand-jnj", "johnson-and-johnson", "Johnson & Johnson", ["personal-care", "healthcare-wellness"], {
    shortDescription: L("Personal care products", "Soins personnels", "Körperpflege", "व्यक्तिगत देखभाल"),
    logo: "/images/brands/johnson-and-johnson.png",
  }),
  brand("brand-keya", "keya", "Keya", ["spices-masalas"], {
    shortDescription: L("Spices and seasonings", "Épices et assaisonnements", "Gewürze und Würzmittel", "मसाले और सीज़निंग"),
    logo: "/images/brands/keya.svg",
  }),
  brand("brand-parle", "parle", "Parle", ["biscuits-confectionery"], {
    featured: true,
    shortDescription: L("Biscuits, candies and confectionery", "Biscuits, bonbons et confiserie", "Kekse, Bonbons und Süßwaren", "बिस्कुट, कैंडी और कन्फेक्शनरी"),
    logo: "/images/brands/parle.png",
  }),
  brand("brand-jolochips", "jolochips", "Jolochips", ["snacks"], {
    shortDescription: L("Chips and snacks", "Chips et snacks", "Chips und Snacks", "चिप्स और स्नैक"),
    logo: "/images/brands/jolochips.svg",
  }),
  brand("brand-himalaya", "himalaya", "Himalaya", ["healthcare-wellness", "personal-care"], {
    shortDescription: L("Personal care and wellness", "Soins et bien-être", "Körperpflege und Wellness", "व्यक्तिगत देखभाल और वेलनेस"),
    logo: "/images/brands/himalaya.png",
  }),
  brand("brand-cothas", "cothas", "Cothas", ["coffee"], {
    shortDescription: L("Coffee products", "Produits de café", "Kaffeeprodukte", "कॉफ़ी उत्पाद"),
    logo: "/images/brands/cothas.png",
  }),
];

export function getBrandBySlug(slug: string) {
  return brands.find((b) => b.slug === slug && b.active);
}

export function getBrandById(id: string) {
  return brands.find((b) => b.id === id && b.active);
}

export function getFeaturedBrands() {
  return brands.filter((b) => b.featured && b.active);
}

export function getSubBrands(parentBrandId: string) {
  return brands.filter((b) => b.parentBrandId === parentBrandId && b.active);
}

export function getBrandsByCategory(categoryId: string) {
  return brands.filter((b) => b.categoryIds.includes(categoryId) && b.active);
}

/** Top-level brands for logo carousel — logo-ready first, then featured, then alphabetical */
export function getCarouselBrands(limit = 20) {
  const topLevel = brands.filter((b) => b.active && !b.parentBrandId);
  const hasAsset = (b: Brand) => Boolean(b.logo?.match(/\.(png|webp|jpg|jpeg)$/i));
  const eligible = topLevel;
  const withLogo = eligible.filter(hasAsset);
  const featured = eligible.filter((b) => b.featured && !hasAsset(b));
  const rest = eligible
    .filter((b) => !b.featured && !hasAsset(b))
    .sort((a, b) => a.name.localeCompare(b.name));
  return [...withLogo, ...featured, ...rest].slice(0, limit);
}

/** Brands with downloaded logo assets for prominent display */
export function getBrandsWithLogos() {
  return brands.filter(
    (b) => b.active && !b.parentBrandId && b.logo?.match(/\.(png|webp|jpg|jpeg)$/i)
  );
}

export function getRelatedBrands(brand: Brand, limit = 4) {
  if (brand.relatedBrandIds?.length) {
    return brand.relatedBrandIds
      .map((id) => getBrandById(id))
      .filter((b): b is Brand => !!b)
      .slice(0, limit);
  }
  return brands
    .filter(
      (b) =>
        b.id !== brand.id &&
        b.active &&
        b.categoryIds.some((c) => brand.categoryIds.includes(c))
    )
    .slice(0, limit);
}
