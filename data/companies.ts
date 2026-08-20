import type { Company } from "@/types/branded";
import type { LocalizedString } from "@/types";

const L = (en: string, fr: string, de: string, hi: string): LocalizedString => ({
  en,
  fr,
  de,
  hi,
});

/** Parent company groups — expandable for future sub-brands */
export const companies: Company[] = [
  {
    id: "co-hul",
    slug: "hul",
    name: "Hindustan Unilever",
    description: L(
      "Consumer and FMCG products portfolio — additional HUL brands can be added.",
      "Portefeuille de produits de consommation et FMCG — d'autres marques HUL peuvent être ajoutées.",
      "Konsum- und FMCG-Produktportfolio — weitere HUL-Marken können hinzugefügt werden.",
      "उपभोक्ता और FMCG उत्पाद पोर्टफोलियो — अतिरिक्त HUL ब्रांड जोड़े जा सकते हैं।"
    ),
    active: true,
  },
  {
    id: "co-itc",
    slug: "itc",
    name: "ITC",
    description: L(
      "Food and FMCG brands including Aashirvaad and YiPPee!",
      "Marques alimentaires et FMCG incluant Aashirvaad et YiPPee!",
      "Lebensmittel- und FMCG-Marken einschließlich Aashirvaad und YiPPee!",
      "आशीर्वाद और YiPPee! सहित खाद्य और FMCG ब्रांड।"
    ),
    active: true,
  },
  {
    id: "co-nestle",
    slug: "nestle-group",
    name: "Nestlé",
    description: L(
      "Global food and beverage company — Maggi and other Nestlé brands.",
      "Entreprise alimentaire et boissons mondiale — Maggi et autres marques Nestlé.",
      "Globales Lebensmittel- und Getränkeunternehmen — Maggi und andere Nestlé-Marken.",
      "वैश्विक खाद्य और पेय कंपनी — Maggi और अन्य Nestlé ब्रांड।"
    ),
    active: true,
  },
  {
    id: "co-tata-consumer",
    slug: "tata-consumer-group",
    name: "Tata Consumer",
    description: L(
      "Tea and consumer products portfolio.",
      "Portefeuille de thé et produits de consommation.",
      "Tee- und Konsumgüterportfolio.",
      "चाय और उपभोक्ता उत्पाद पोर्टफोलियो।"
    ),
    active: true,
  },
];

export function getCompanyById(id: string) {
  return companies.find((c) => c.id === id);
}

export function getCompanyBySlug(slug: string) {
  return companies.find((c) => c.slug === slug);
}
