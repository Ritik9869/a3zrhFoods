import type { LocalizedString } from "@/types";

const L = (en: string, fr: string, de: string, hi: string): LocalizedString => ({
  en,
  fr,
  de,
  hi,
});

/** Eight differentiators for /why-a3zh — A3ZRH-specific, not copied from third parties */
export const whyA3zhDifferentiators = [
  {
    id: "d1",
    title: L(
      "Mixed Catalogue Sourcing",
      "Approvisionnement catalogue mixte",
      "Gemischter Katalog-Einkauf",
      "मिश्रित कैटलॉग सोर्सिंग"
    ),
    description: L(
      "From rice and spices to snacks, beverages and personal care — source multiple FMCG categories through one professional enquiry workflow.",
      "Du riz aux épices, snacks, boissons et soins — plusieurs catégories via un flux d'enquête professionnel.",
      "Von Reis und Gewürzen bis Snacks und Getränke — mehrere FMCG-Kategorien über einen professionellen Anfrageprozess.",
      "चावल और मसाले से स्नैक और पेय तक — एक पेशेवर पूछताछ वर्कफ़्लो से कई FMCG श्रेणियाँ।"
    ),
  },
  {
    id: "d2",
    title: L(
      "Trusted Brand Portfolio",
      "Portefeuille de marques de confiance",
      "Vertrauenswürdiges Markenportfolio",
      "विश्वसनीय ब्रांड पोर्टफोलियो"
    ),
    description: L(
      "Access leading Indian FMCG brands that international buyers know and trust — presented with clear product information.",
      "Accédez aux grandes marques indiennes que les acheteurs internationaux connaissent et auxquelles ils font confiance.",
      "Führende indische FMCG-Marken mit klaren Produktinformationen für internationale Käufer.",
      "अंतर्राष्ट्रीय खरीदारों द्वारा जाने-माने भारतीय FMCG ब्रांड — स्पष्ट उत्पाद जानकारी के साथ।"
    ),
  },
  {
    id: "d3",
    title: L(
      "Bulk Enquiry System",
      "Système d'enquête en gros",
      "Bulk-Anfragesystem",
      "थोक पूछताछ प्रणाली"
    ),
    description: L(
      "Build your enquiry list across brands and products, add quantities, and submit once — designed for wholesale buyers.",
      "Constituez votre liste de demandes, ajoutez les quantités et soumettez — conçu pour les acheteurs en gros.",
      "Anfrageliste über Marken und Produkte erstellen — für Großhandelskäufer.",
      "ब्रांड और उत्पादों में पूछताछ सूची बनाएं, मात्रा जोड़ें और एक बार सबमिट करें।"
    ),
  },
  {
    id: "d4",
    title: L(
      "Transparent Quotation Process",
      "Processus de devis transparent",
      "Transparenter Angebotsprozess",
      "पारदर्शी कोटेशन प्रक्रिया"
    ),
    description: L(
      "Clear enquiry handling with professional follow-up — no opaque pricing games, just straightforward B2B communication.",
      "Gestion claire des demandes avec suivi professionnel — communication B2B directe.",
      "Klare Anfragenbearbeitung mit professionellem Follow-up — transparente B2B-Kommunikation.",
      "स्पष्ट पूछताछ हैंडलिंग और पेशेवर फॉलो-अप — सीधी B2B संचार।"
    ),
  },
  {
    id: "d5",
    title: L(
      "Quality-Focused Selection",
      "Sélection axée sur la qualité",
      "Qualitätsorientierte Auswahl",
      "गुणवत्ता-केंद्रित चयन"
    ),
    description: L(
      "Structured sourcing with export-ready product standards across our branded catalogue categories.",
      "Approvisionnement structuré avec des normes export pour notre catalogue de marques.",
      "Strukturierte Beschaffung mit exportfähigen Standards im Markenkatalog.",
      "ब्रांडेड कैटलॉग श्रेणियों में निर्यात-तैयार मानकों के साथ संरचित सोर्सिंग।"
    ),
  },
  {
    id: "d6",
    title: L(
      "Global Buyer Support",
      "Support acheteur international",
      "Globale Käuferunterstützung",
      "वैश्विक खरीदार सहायता"
    ),
    description: L(
      "Multilingual catalogue access and responsive enquiry support for distributors and importers worldwide.",
      "Catalogue multilingue et support réactif pour distributeurs et importateurs.",
      "Mehrsprachiger Katalog und reaktiver Support für Distributoren weltweit.",
      "वैश्विक वितरकों के लिए बहुभाषी कैटलॉग और त्वरित पूछताछ सहायता।"
    ),
  },
  {
    id: "d7",
    title: L(
      "Category Breadth",
      "Largeur de catégories",
      "Kategoriebreite",
      "श्रेणी विस्तार"
    ),
    description: L(
      "Rice, spices, tea, snacks, instant foods, confectionery, oils, personal care and more — one platform for diverse sourcing.",
      "Riz, épices, thé, snacks, aliments instantanés, confiserie, huiles et soins — une plateforme diversifiée.",
      "Reis, Gewürze, Tee, Snacks, Instant-Lebensmittel, Süßwaren, Öle und mehr — eine Plattform.",
      "चावल, मसाले, चाय, स्नैक, इंस्टेंट फ़ूड, कन्फेक्शनरी, तेल और अधिक — एक प्लेटफ़ॉर्म।"
    ),
  },
  {
    id: "d8",
    title: L(
      "Professional B2B Experience",
      "Expérience B2B professionnelle",
      "Professionelles B2B-Erlebnis",
      "पेशेवर B2B अनुभव"
    ),
    description: L(
      "Built for serious buyers who need reliable access to Indian consumer goods — not a retail shopping experience.",
      "Conçu pour les acheteurs sérieux ayant besoin d'un accès fiable aux biens de consommation indiens.",
      "Für ernsthafte Käufer mit zuverlässigem Zugang zu indischen Konsumgütern.",
      "गंभीर खरीदारों के लिए जिन्हें भारतीय उपभोक्ता वस्तुओं तक विश्वसनीय पहुँच चाहिए।"
    ),
  },
];

export const whyA3zhProcessSteps = [
  {
    num: 1,
    title: L("Share Your Requirements", "Partagez vos besoins", "Anforderungen teilen", "अपनी आवश्यकताएँ साझा करें"),
    description: L(
      "Browse our branded catalogue and tell us what products, brands and quantities you need.",
      "Parcourez notre catalogue et indiquez produits, marques et quantités.",
      "Durchsuchen Sie unseren Katalog und nennen Sie Produkte, Marken und Mengen.",
      "कैटलॉग देखें और उत्पाद, ब्रांड व मात्रा बताएं।"
    ),
  },
  {
    num: 2,
    title: L("Build Your Enquiry List", "Constituez votre liste", "Anfrageliste erstellen", "पूछताछ सूची बनाएं"),
    description: L(
      "Add products to your enquiry list with quantities and any specific requirements.",
      "Ajoutez des produits à votre liste avec quantités et exigences.",
      "Produkte mit Mengen und Anforderungen zur Liste hinzufügen.",
      "उत्पादों को मात्रा और आवश्यकताओं के साथ सूची में जोड़ें।"
    ),
  },
  {
    num: 3,
    title: L("Submit Enquiry Details", "Soumettez les détails", "Anfragedetails senden", "पूछताछ विवरण सबमिट करें"),
    description: L(
      "Share your business information, country and contact details through our enquiry form.",
      "Partagez vos informations professionnelles via notre formulaire.",
      "Geschäftsinformationen über unser Anfrageformular teilen.",
      "पूछताछ फ़ॉर्म के माध्यम से व्यवसायिक विवरण साझा करें।"
    ),
  },
  {
    num: 4,
    title: L("We Review & Respond", "Nous examinons et répondons", "Prüfung und Antwort", "हम समीक्षा और जवाब देते हैं"),
    description: L(
      "Our team reviews your requirements and responds with availability and quotation information.",
      "Notre équipe examine et répond avec disponibilité et devis.",
      "Unser Team prüft und antwortet mit Verfügbarkeit und Angebot.",
      "हमारी टीम समीक्षा करके उपलब्धता और कोटेशन भेजती है।"
    ),
  },
  {
    num: 5,
    title: L("Confirm & Plan Fulfilment", "Confirmez et planifiez", "Bestätigen und planen", "पुष्टि और पूर्ति योजना"),
    description: L(
      "Work with us to confirm product selection, pack sizes and export-ready fulfilment plans.",
      "Confirmez la sélection, les formats et la planification export.",
      "Produktauswahl, Packgrößen und Exportplanung bestätigen.",
      "उत्पाद चयन, पैक साइज और निर्यात योजना की पुष्टि करें।"
    ),
  },
  {
    num: 6,
    title: L("Ongoing Partnership", "Partenariat continu", "Fortlaufende Partnerschaft", "निरंतर साझेदारी"),
    description: L(
      "Build a long-term sourcing relationship with consistent communication and repeat enquiries.",
      "Construisez une relation d'approvisionnement à long terme.",
      "Langfristige Beschaffungsbeziehung mit konsistenter Kommunikation aufbauen.",
      "लगातार संचार के साथ दीर्घकालिक सोर्सिंग संबंध बनाएं।"
    ),
  },
];

export const whyA3zhTrustCards = [
  {
    id: "quality",
    abbr: "QC",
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
    abbr: "EXP",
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
    abbr: "SUP",
    title: L("Reliable Supply", "Approvisionnement fiable", "Zuverlässige Lieferung", "विश्वसनीय आपूर्ति"),
    description: L(
      "Consistent fulfilment for wholesale and private-label requirements.",
      "Exécution constante pour le gros et le marque blanche.",
      "Konstante Erfüllung für Großhandel und Private Label.",
      "थोक और प्राइवेट-लेबल आवश्यकताओं के लिए स्थिर पूर्ति।"
    ),
  },
  {
    id: "service",
    abbr: "B2B",
    title: L("Professional Service", "Service professionnel", "Professioneller Service", "पेशेवर सेवा"),
    description: L(
      "Responsive enquiry handling and quotation support.",
      "Gestion réactive des demandes et devis.",
      "Schnelle Anfragenbearbeitung und Angebotsunterstützung.",
      "त्वरित पूछताछ और कोटेशन सहायता।"
    ),
  },
];
