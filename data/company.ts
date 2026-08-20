import type { CompanyInfo } from "@/types";

const L = (en: string, fr: string, de: string, hi: string) => ({ en, fr, de, hi });

/** Primary business inbox — site contact + product enquiry delivery */
export const BUSINESS_EMAIL = "info@a3zrhfoods.com";

/** A3ZRH foods and institution — company details */
export const companyInfo: CompanyInfo = {
  name: "A3ZRH foods and institution",
  tagline: L(
    "Foods and Institution for Exports.",
    "Aliments et institution pour l'export.",
    "Lebensmittel und Institution für den Export.",
    "निर्यात के लिए खाद्य और संस्थान।"
  ),
  address: L(
    "[UPDATE THIS CONTENT] — Registered office address, City, State, India",
    "[METTEZ À JOUR] — Adresse du siège, Ville, État, Inde",
    "[AKTUALISIEREN] — Firmensitz, Stadt, Bundesland, Indien",
    "[अपडेट करें] — पंजीकृत कार्यालय पता, शहर, राज्य, भारत"
  ),
  phone: "[UPDATE THIS CONTENT] — +91-XXXXXXXXXX",
  email: BUSINESS_EMAIL,
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918076025075",
  businessHours: L(
    "Mon – Sat: 9:00 AM – 10:00 PM IST",
    "Lun – Sam : 9h00 – 22h00 IST",
    "Mo – Sa : 9:00 – 22:00 Uhr IST",
    "सोम – शनि: 9:00 – 22:00 IST"
  ),
  mapLat: undefined,
  mapLng: undefined,
};

export const whyChooseUs = [
  {
    id: "quality",
    icon: "shield",
    title: L("Quality Focus", "Focus qualité", "Qualitätsfokus", "गुणवत्ता पर ध्यान"),
    description: L(
      "Structured sourcing and quality checks for export-ready products.",
      "Approvisionnement structuré et contrôles qualité pour l'export.",
      "Strukturierte Beschaffung und Qualitätsprüfungen für den Export.",
      "निर्यात-तैयार उत्पादों के लिए संरचित सोर्सिंग और गुणवत्ता जाँच।"
    ),
  },
  {
    id: "export",
    icon: "globe",
    title: L("Export Expertise", "Expertise export", "Export-Kompetenz", "निर्यात विशेषज्ञता"),
    description: L(
      "B2B workflows designed for international buyers and distributors.",
      "Flux B2B conçus pour les acheteurs et distributeurs internationaux.",
      "B2B-Workflows für internationale Käufer und Händler.",
      "अंतर्राष्ट्रीय खरीदारों और वितरकों के लिए B2B वर्कफ़्लो।"
    ),
  },
  {
    id: "supply",
    icon: "truck",
    title: L("Reliable Supply", "Approvisionnement fiable", "Zuverlässige Lieferung", "विश्वसनीय आपूर्ति"),
    description: L(
      "Consistent fulfilment for wholesale and private-label requirements.",
      "Exécution constante pour le gros et le marque blanche.",
      "Konstante Erfüllung für Großhandel und Private Label.",
      "थोक और प्राइवेट-लेबल आवश्यकताओं के लिए स्थिर पूर्ति।"
    ),
  },
  {
    id: "variety",
    icon: "grid",
    title: L("Product Variety", "Variété de produits", "Produktvielfalt", "उत्पाद विविधता"),
    description: L(
      "Festive, food, beverage and specialty categories in one catalogue.",
      "Catégories festives, alimentaires, boissons et spécialités.",
      "Festliche, Lebensmittel-, Getränke- und Spezialkategorien.",
      "एक कैटलॉग में उत्सव, खाद्य, पेय और विशेष श्रेणियाँ।"
    ),
  },
  {
    id: "service",
    icon: "headset",
    title: L("Professional Service", "Service professionnel", "Professioneller Service", "पेशेवर सेवा"),
    description: L(
      "Responsive enquiry handling and quotation support.",
      "Gestion réactive des demandes et devis.",
      "Schnelle Anfragenbearbeitung und Angebotsunterstützung.",
      "त्वरित पूछताछ और कोटेशन सहायता।"
    ),
  },
  {
    id: "reach",
    icon: "map",
    title: L("Global Reach", "Portée mondiale", "Globale Reichweite", "वैश्विक पहुँच"),
    description: L(
      "Export-oriented catalogue built for international markets.",
      "Catalogue orienté export pour les marchés internationaux.",
      "Exportorientierter Katalog für internationale Märkte.",
      "अंतर्राष्ट्रीय बाज़ारों के लिए निर्यात-उन्मुख कैटलॉग।"
    ),
  },
];

export const aboutContent = {
  intro: L(
    "A3ZRH foods and institution is a professional B2B export and product catalogue platform showcasing quality consumer goods, festive items, food products and specialty lines for international buyers.",
    "A3ZRH foods and institution est une plateforme B2B professionnelle présentant des produits de consommation, articles festifs et gammes alimentaires pour les acheteurs internationaux.",
    "A3ZRH foods and institution ist eine professionelle B2B-Exportplattform mit Konsumgütern, Festartikeln und Lebensmitteln für internationale Käufer.",
    "A3ZRH foods and institution अंतर्राष्ट्रीय खरीदारों के लिए गुणवत्ता उपभोक्ता, उत्सव और खाद्य उत्पादों की B2B निर्यात कैटलॉग प्लेटफ़ॉर्म है।"
  ),
  whoWeAre: L(
    "[UPDATE THIS CONTENT] — Describe A3ZRH foods and institution's background, location, and export focus with verified facts only.",
    "[METTEZ À JOUR] — Décrivez A3ZRH foods and institution avec des faits vérifiés uniquement.",
    "[AKTUALISIEREN] — Beschreiben Sie A3ZRH foods and institution nur mit verifizierten Fakten.",
    "[अपडेट करें] — A3ZRH foods and institution का विवरण केवल सत्यापित तथ्यों के साथ दें।"
  ),
  whatWeOffer: L(
    "We offer a structured product catalogue spanning Diwali décor, snack foods, branded beverage syrups, basmati rice, specialty grocery and seasonal lines — available for wholesale enquiry and export quotations.",
    "Nous proposons un catalogue structuré : décor Diwali, snacks, sirops, riz basmati et épicerie spécialisée — disponible sur devis.",
    "Strukturierter Katalog: Diwali-Deko, Snacks, Sirupe, Basmatireis und Spezialitäten — auf Anfrage.",
    "संरचित कैटलॉग: दीवाली सजावट, स्नैक, सिरप, बासमती चावल और विशेष किराना — थोक पूछताछ पर।"
  ),
  whyUs: L(
    "Our platform is built for serious B2B buyers who need clear product information, multilingual access, and a straightforward enquiry-to-quote workflow.",
    "Conçu pour les acheteurs B2B exigeant des informations claires et un parcours de devis simple.",
    "Für B2B-Käufer mit klaren Produktinfos und einfachem Anfrageprozess.",
    "स्पष्ट उत्पाद जानकारी और सीधे कोटेशन वर्कफ़्लो वाले B2B खरीदारों के लिए।"
  ),
  markets: L(
    "[UPDATE THIS CONTENT] — List export markets only when confirmed.",
    "[METTEZ À JOUR] — Marchés d'export confirmés uniquement.",
    "[AKTUALISIEREN] — Nur bestätigte Exportmärkte.",
    "[अपडेट करें] — केवल पुष्टि किए गए निर्यात बाज़ार।"
  ),
};

export const companyMission = L(
  "To connect international buyers with trusted Indian FMCG brands through transparent sourcing, quality-focused fulfilment, and professional B2B service.",
  "Connecter les acheteurs internationaux aux marques indiennes de confiance via un sourcing transparent et un service B2B professionnel.",
  "Internationale Käufer mit vertrauenswürdigen indischen FMCG-Marken durch transparentes Sourcing und professionellen B2B-Service verbinden.",
  "पारदर्शी सोर्सिंग और पेशेवर B2B सेवा के माध्यम से अंतर्राष्ट्रीय खरीदारों को विश्वसनीय भारतीय FMCG ब्रांडों से जोड़ना।"
);

export const companyVision = L(
  "To be a preferred export partner for businesses seeking reliable access to India's diverse consumer goods catalogue.",
  "Devenir le partenaire export de référence pour l'accès fiable au catalogue indien.",
  "Bevorzugter Exportpartner für zuverlässigen Zugang zum indischen Konsumgüterkatalog zu sein.",
  "भारत के विविध उपभोक्ता उत्पाद कैटलॉग तक विश्वसनीय पहुँच चाहने वाले व्यवसायों के लिए पसंदीदा निर्यात साझेदार बनना।"
);

export const companyValues = [
  {
    id: "reliability",
    title: L("Reliability", "Fiabilité", "Zuverlässigkeit", "विश्वसनीयता"),
    description: L(
      "Consistent fulfilment and clear communication throughout the enquiry process.",
      "Exécution constante et communication claire.",
      "Konstante Erfüllung und klare Kommunikation.",
      "पूछताछ प्रक्रिया में स्थिर पूर्ति और स्पष्ट संचार।"
    ),
  },
  {
    id: "quality",
    title: L("Quality", "Qualité", "Qualität", "गुणवत्ता"),
    description: L(
      "Structured sourcing with export-ready product standards.",
      "Approvisionnement structuré aux normes export.",
      "Strukturierte Beschaffung mit Exportstandards.",
      "निर्यात-तैयार उत्पाद मानकों के साथ संरचित सोर्सिंग।"
    ),
  },
  {
    id: "transparency",
    title: L("Transparency", "Transparence", "Transparenz", "पारदर्शिता"),
    description: L(
      "Clear product information and straightforward quotation workflows.",
      "Informations produit claires et devis transparents.",
      "Klare Produktinformationen und transparente Angebotsprozesse.",
      "स्पष्ट उत्पाद जानकारी और सीधे कोटेशन वर्कफ़्लो।"
    ),
  },
  {
    id: "partnership",
    title: L("Partnership", "Partenariat", "Partnerschaft", "साझेदारी"),
    description: L(
      "Long-term relationships built on trust with buyers and distributors.",
      "Relations durables fondées sur la confiance.",
      "Langfristige Beziehungen auf Vertrauensbasis.",
      "खरीदारों और वितरकों के साथ विश्वास पर आधारित दीर्घकालिक संबंध।"
    ),
  },
];
