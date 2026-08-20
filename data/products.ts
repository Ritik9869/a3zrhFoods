import type { Product, LocalizedString } from "@/types";

const L = (en: string, fr: string, de: string, hi: string): LocalizedString => ({
  en,
  fr,
  de,
  hi,
});

const spec = (label: LocalizedString, value: LocalizedString) => ({ label, value });

function p(
  id: string,
  slug: string,
  name: LocalizedString,
  categorySlug: string,
  subcategorySlug: string | undefined,
  material: string,
  variant: string,
  packaging: string,
  featured = false,
  customDesc?: LocalizedString
): Product {
  const desc = customDesc ?? L(
    `Premium quality ${name.en} sourced from top Indian producers. Available for bulk export, wholesale supply, OEM and private label packaging worldwide.`,
    `${name.fr} de qualité supérieure provenant des meilleurs producteurs indiens. Disponible pour l'export en vrac, la vente en gros et le conditionnement sous marque de distributeur.`,
    `Hochwertige ${name.de} von führenden indischen Erzeugern. Verfügbar für Großexport, Großhandel und Eigenmarkenverpackung weltweit.`,
    `शीर्ष भारतीय उत्पादकों से प्राप्त प्रीमियम गुणवत्ता वाला ${name.hi}। दुनिया भर में थोक निर्यात और निजी लेबल पैकेजिंग के लिए उपलब्ध।`
  );

  return {
    id,
    slug,
    name,
    description: desc,
    shortDescription: L(
      `${variant ? `${variant} • ` : ""}Premium ${name.en} for wholesale and export.`,
      `${variant ? `${variant} • ` : ""}${name.fr} de qualité supérieure pour le gros et l'export.`,
      `${variant ? `${variant} • ` : ""}Premium ${name.de} für Großhandel und Export.`,
      `${variant ? `${variant} • ` : ""}थोक और निर्यात के लिए प्रीमियम ${name.hi}।`
    ),
    categorySlug,
    subcategorySlug,
    images: [
      `/images/products/${slug}-1.jpg`,
      `/images/products/${slug}-2.jpg`,
    ],
    specifications: [
      spec(L("Category", "Catégorie", "Kategorie", "श्रेणी"), L(categorySlug.replace(/-/g, " ").toUpperCase(), categorySlug, categorySlug, categorySlug)),
      spec(L("Type / Variant", "Type / Variante", "Typ / Variante", "प्रकार / वेरियंट"), L(variant, variant, variant, variant)),
      spec(L("Origin", "Origine", "Herkunft", "उत्पत्ति"), L("India", "Inde", "Indien", "भारत")),
      spec(L("Packaging", "Emballage", "Verpackung", "पैकेजिंग"), L(packaging, packaging, packaging, packaging)),
      spec(L("Material / Processing", "Matériau", "Material", "सामग्री"), L(material, material, material, material)),
      spec(L("Supply Capacity", "Capacité", "Lieferkapazität", "आपूर्ति क्षमता"), L("Bulk / FCL / LCL Container Load", "Conteneurs FCL / LCL", "FCL / LCL Container", "थोक / FCL / LCL")),
    ],
    features: [
      L("100% Authentic Indian origin", "100% Origine Inde", "100% Indische Herkunft", "100% प्रामाणिक भारतीय"),
      L("Private Label & OEM packaging available", "Marque privée & OEM", "Eigenmarke & OEM verfügbar", "निजी लेबल और OEM पैकेजिंग"),
      L("Hygienically sorted and processed", "Hygiéniquement traité", "Hygienisch verarbeitet", "स्वच्छ रूप से संसाधित"),
      L("Export-grade packaging & global compliance", "Conforme aux normes export", "Export-Standard", "निर्यात-मानक पैकेजिंग"),
    ],
    countryOfOrigin: L("India", "Inde", "Indien", "भारत"),
    minimumOrderQuantity: L("Enquire for MOQ (Bulk / Container orders supported)", "Demander QMC", "MOQ auf Anfrage", "MOQ के लिए संपर्क करें"),
    packaging: L(packaging, packaging, packaging, packaging),
    businessType: L("B2B / Bulk Export / Private Label", "B2B / Export / Marque privée", "B2B / Großexport / Eigenmarke", "B2B / थोक निर्यात / निजी लेबल"),
    applications: [
      L("Wholesale & Distribution", "Vente en gros & Distribution", "Großhandel & Vertrieb", "थोक एवं वितरण"),
      L("Food Service & Institutional", "Restauration & HORECA", "Gastronomie & Großküchen", "फ़ूड सर्विस और संस्थान"),
      L("Retail & Supermarkets", "Grande distribution", "Einzelhandel & Supermärkte", "खुदरा और सुपरमार्केट"),
    ],
    featured,
    enquiryEnabled: true,
    tags: [name.en, categorySlug, variant, "Export", "Bulk", "B2B"].filter(Boolean),
  };
}

export const products: Product[] = [
  // 1. STAPLES & PULSES (Page 2)
  p("nb-toor-dal", "toor-dal", L("Toor Dal (Pigeon Pea)", "Toor Dal (Pois cajou)", "Toor Dal (Straucherbse)", "तूर दाल (अरहर दाल)"), "staples-pulses", undefined, "Polished / Unpolished", "Polished | Unpolished", "25kg / 50kg PP Bags | 1kg / 2kg / 5kg Retail Pouches", true),
  p("nb-moong-dal", "moong-dal", L("Moong Dal (Yellow Split)", "Moong Dal (Pois mungo jaune)", "Moong Dal (Gelbe Spalterbsen)", "मूंग दाल (पीली दाल)"), "staples-pulses", undefined, "Polished / Unpolished", "Polished | Unpolished", "25kg / 50kg PP Bags | 1kg / 2kg / 5kg Retail Pouches", true),
  p("nb-moong-whole", "moong-whole", L("Moong Whole (Green Gram)", "Moong Whole (Haricot mungo vert)", "Moong Ganze Bohnen (Grüne Gram)", "मूंग साबुत (हरी मूंग)"), "staples-pulses", undefined, "Whole Grains", "Premium Quality Whole", "25kg / 50kg PP Bags | Custom Pouch Packaging", false),
  p("nb-masoor-dal", "masoor-dal", L("Masoor Dal (Red Lentil)", "Masoor Dal (Lentilles rouges)", "Masoor Dal (Rote Linsen)", "मसूर दाल (लाल दाल)"), "staples-pulses", undefined, "Polished / Unpolished", "Polished Red Split", "25kg / 50kg PP Bags | 1kg / 2kg / 5kg Retail Packs", true),
  p("nb-urad-dal", "urad-dal", L("Urad Dal (Split Black Gram)", "Urad Dal (Haricot urd cassé)", "Urad Dal (Gespaltene Urdbohne)", "उड़द दाल (धुली / छिलका)"), "staples-pulses", undefined, "Polished / Unpolished", "Polished | Unpolished", "25kg / 50kg PP Bags | Retail Packs", false),
  p("nb-urad-whole", "urad-whole", L("Urad Whole (Black Gram)", "Urad Whole (Haricot urd entier)", "Urad Ganz (Schwarze Gram)", "उड़द साबुत (काली उड़द)"), "staples-pulses", undefined, "Whole Grains", "Premium Quality Whole", "25kg / 50kg PP Bags | Bulk Packaging", false),
  p("nb-chana-dal", "chana-dal", L("Chana Dal (Bengal Gram Split)", "Chana Dal (Pois chiche cassé)", "Chana Dal (Kichererbsen-Hälften)", "चना दाल"), "staples-pulses", undefined, "Polished / Unpolished", "Polished | Unpolished", "25kg / 50kg PP Bags | Retail Packs", true),
  p("nb-kabuli-chana", "kabuli-chana", L("Kabuli Chana (White Chickpeas)", "Kabuli Chana (Pois chiches blancs)", "Kabuli Chana (Weiße Kichererbsen)", "काबुली चना (सफेद छोले)"), "staples-pulses", undefined, "Whole Legumes", "Premium Large Size (7mm / 8mm / 9mm)", "25kg / 50kg PP Bags | Vacuum Pouches", true),
  p("nb-desi-chana", "desi-chana", L("Desi Chana (Brown Chickpeas)", "Desi Chana (Pois chiches bruns)", "Desi Chana (Braune Kichererbsen)", "देसी चना (काला चना)"), "staples-pulses", undefined, "Whole Legumes", "Premium Quality", "25kg / 50kg PP Bags | Bulk Sacks", false),
  p("nb-rajma", "rajma", L("Rajma (Red Kidney Beans)", "Rajma (Haricots rouges)", "Rajma (Rote Kidneybohnen)", "राजमा (लाल राजमा)"), "staples-pulses", undefined, "Whole Beans", "Premium Quality", "25kg / 50kg PP Bags | Retail Packs", true),
  p("nb-lobia", "lobia", L("Lobia (Black Eyed Beans)", "Lobia (Cornille)", "Lobia (Augenbohnen)", "लोबिया (सफेद लोबिया)"), "staples-pulses", undefined, "Whole Beans", "Premium Quality", "25kg / 50kg PP Bags | Retail Packs", false),
  p("nb-green-peas", "green-peas", L("Green Peas (Dry)", "Petits pois secs", "Grüne Erbsen (Getrocknet)", "हरी मटर (सूखी)"), "staples-pulses", undefined, "Dried Legumes", "Premium Quality", "25kg / 50kg PP Bags", false),
  p("nb-yellow-peas", "yellow-peas", L("Yellow Peas (Dry)", "Pois jaunes secs", "Gelbe Erbsen (Getrocknet)", "पीली मटर (सूखी)"), "staples-pulses", undefined, "Dried Legumes", "Premium Quality", "25kg / 50kg PP Bags", false),
  p("nb-lentils-whole", "lentils-whole", L("Lentils Whole (Brown / Green)", "Lentilles entières (Brunes / Vertes)", "Ganze Linsen (Braun / Grün)", "साबुत दालें (काली / भूरी मसूर)"), "staples-pulses", undefined, "Whole Lentils", "Premium Quality", "25kg / 50kg PP Bags", false),
  p("nb-moth-beans", "moth-beans", L("Moth Beans (Matki)", "Haricots papillon (Moth)", "Mothbohnen (Matki)", "मोठ दाल (मटकी)"), "staples-pulses", undefined, "Whole Legumes", "Premium Quality", "25kg / 50kg PP Bags", false),
  p("nb-horse-gram", "horse-gram", L("Horse Gram (Kulthi Dal)", "Dolique à deux fleurs (Kulthi)", "Pferdebohne (Kulthi Dal)", "कुलथी दाल (हॉर्स ग्राम)"), "staples-pulses", undefined, "Whole Pulses", "Premium Quality", "25kg / 50kg PP Bags", false),
  p("nb-pinto-beans", "pinto-beans", L("Pinto Beans", "Haricots pinto", "Pintobohnen", "पिंटो बीन्स"), "staples-pulses", undefined, "Whole Beans", "Premium Quality", "25kg / 50kg PP Bags", false),
  p("nb-black-matpe-beans", "black-matpe-beans", L("Black Matpe Beans", "Haricots noirs Matpe", "Schwarze Matpe-Bohnen", "काली मटपे बीन्स"), "staples-pulses", undefined, "Whole Beans", "Premium Quality", "25kg / 50kg PP Bags", false),
  p("nb-soyabean", "soyabean", L("Soyabean (Yellow Whole)", "Soja (Graines entières)", "Sojabohnen (Ganz)", "सोयाबीन (साबुत)"), "staples-pulses", undefined, "Whole Beans", "Premium Quality", "25kg / 50kg PP Bags", false),

  // 2. SPICES & MASALAS (Page 3)
  p("nb-turmeric-powder", "turmeric-powder", L("Turmeric Powder (Haldi)", "Curcuma en poudre (Haldi)", "Kurkumapulver (Haldi)", "हल्दी पाउडर (हल्दी)"), "spices-masalas", undefined, "100% Natural Turmeric", "Powder | Finger | Bulb", "25kg HDPE Bags | 100g / 200g / 500g / 1kg Pouches", true),
  p("nb-red-chili-powder", "red-chili-powder", L("Red Chili Powder (Lal Mirch)", "Piment rouge en poudre (Lal Mirch)", "Rotes Chilipulver (Lal Mirch)", "लाल मिर्च पाउडर"), "spices-masalas", undefined, "Pure Indian Red Chilies", "Powder | Crushed | Whole", "25kg HDPE Bags | 100g / 200g / 500g / 1kg Pouches", true),
  p("nb-coriander-powder", "coriander-powder", L("Coriander Powder (Dhania)", "Coriandre en poudre (Dhania)", "Korianderpulver (Dhania)", "धनिया पाउडर"), "spices-masalas", undefined, "Aromatic Coriander", "Powder | Whole", "25kg Bags | Retail Pouches", true),
  p("nb-cumin-seeds", "cumin-seeds", L("Cumin Seeds (Jeera)", "Graines de cumin (Jeera)", "Kreuzkümmelsamen (Jeera)", "जीरा (साबुत जीरा)"), "spices-masalas", undefined, "Sortex Cleaned Cumin", "Whole | Powder", "25kg / 50kg Bags | Retail Pouches", true),
  p("nb-black-pepper", "black-pepper", L("Black Pepper (Kali Mirch)", "Poivre noir (Kali Mirch)", "Schwarzer Pfeffer (Kali Mirch)", "काली मिर्च"), "spices-masalas", undefined, "Malabar Black Pepper", "Whole | Powder", "25kg / 50kg Bags | Jars | Pouches", true),
  p("nb-fennel-seeds", "fennel-seeds", L("Fennel Seeds (Saunf)", "Graines de fenouil (Saunf)", "Fenchelsamen (Saunf)", "सौंफ"), "spices-masalas", undefined, "Green Fennel Seeds", "Whole | Powder", "25kg / 50kg Bags | Pouches", false),
  p("nb-fenugreek-seeds", "fenugreek-seeds", L("Fenugreek Seeds (Methi)", "Graines de fenugrec (Methi)", "Bockshornkleesamen (Methi)", "मेथी दाना"), "spices-masalas", undefined, "Natural Seeds", "Whole | Powder", "25kg Bags | Pouches", false),
  p("nb-mustard-seeds", "mustard-seeds", L("Mustard Seeds (Rai / Sarson)", "Graines de moutarde (Rai)", "Senfkörner (Rai)", "राई / सरसों"), "spices-masalas", undefined, "Yellow / Black / Brown", "Yellow | Black | Brown", "25kg Bags | Pouches", false),
  p("nb-cardamom", "cardamom", L("Green Cardamom (Elaichi)", "Cardamome verte (Elaichi)", "Grüner Kardamom (Elaichi)", "हरी इलायची"), "spices-masalas", undefined, "Alleppey Green Cardamom", "Green | Black (6mm - 8mm+)", "500g / 1kg / 5kg Master Cartons", true),
  p("nb-cinnamon", "cinnamon", L("Cinnamon (Dalchini)", "Cannelle (Dalchini)", "Zimt (Dalchini)", "दालचीनी"), "spices-masalas", undefined, "Pure Cinnamon", "Sticks | Powder", "10kg / 25kg Cartons | Pouches", false),
  p("nb-cloves", "cloves", L("Cloves (Laung)", "Clous de girofle (Laung)", "Gewürznelken (Laung)", "लौंग"), "spices-masalas", undefined, "Whole Cloves", "Whole | Powder", "10kg / 25kg Cartons | Pouches", false),
  p("nb-star-anise", "star-anise", L("Star Anise (Chakra Phool)", "Anis étoilé (Chakra Phool)", "Sternanis (Chakra Phool)", "चक्र फूल"), "spices-masalas", undefined, "Whole Flower", "Whole | Powder", "10kg / 25kg Cartons", false),
  p("nb-black-cardamom", "black-cardamom", L("Black Cardamom (Badi Elaichi)", "Cardamome noire (Badi Elaichi)", "Schwarzer Kardamom (Badi Elaichi)", "बड़ी इलायची"), "spices-masalas", undefined, "Whole Pods", "Whole", "10kg / 25kg Cartons", false),
  p("nb-bay-leaves", "bay-leaves", L("Bay Leaves (Tej Patta)", "Feuilles de laurier (Tej Patta)", "Lorbeerblätter (Tej Patta)", "तेज पत्ता"), "spices-masalas", undefined, "Whole Dry Leaves", "Whole", "5kg / 10kg Compressed Bales", false),
  p("nb-dry-red-chili", "dry-red-chili", L("Dry Red Chili (Sabut Lal Mirch)", "Piment rouge entier séché", "Ganze getrocknete rote Chilis", "साबुत लाल मिर्च (सूखी)"), "spices-masalas", undefined, "Stem / Stemless Whole", "Whole (Sannam / Teja / Byadgi)", "10kg / 25kg Jute & PP Bags", false),
  p("nb-asafoetida", "asafoetida", L("Asafoetida (Hing)", "Asafoetida (Hing)", "Asant (Hing)", "हींग (कंपाउंड / शुद्ध)"), "spices-masalas", undefined, "Compounded / Lump", "Powder | Compound", "50g / 100g / 500g Plastic Containers", false),
  p("nb-ginger-powder", "ginger-powder", L("Ginger Powder (Sonth)", "Gingembre en poudre (Sonth)", "Ingwerpulver (Sonth)", "सोंठ पाउडर (अदरक पाउडर)"), "spices-masalas", undefined, "Dehydrated Ginger", "Powder | Slice", "25kg Bags | Pouches", false),
  p("nb-garlic-powder", "garlic-powder", L("Garlic Powder (Lehsun Powder)", "Ail en poudre", "Knoblauchpulver", "लहसुन पाउडर / फ्लेक्स"), "spices-masalas", undefined, "Dehydrated Garlic", "Powder | Flakes", "25kg Bags | Cartons", false),
  p("nb-onion-powder", "onion-powder", L("Onion Powder (Pyaz Powder)", "Oignon en poudre", "Zwiebelpulver", "प्याज पाउडर / फ्लेक्स"), "spices-masalas", undefined, "Dehydrated Onion", "Powder | Flakes", "25kg Bags | Cartons", false),
  p("nb-chicken-masala", "chicken-masala", L("Chicken Masala Blend", "Mélange épices poulet", "Hähnchen-Masala-Mischung", "चिकन मसाला"), "spices-masalas", undefined, "Traditional Spice Blend", "Ground Blend", "50g / 100g / 500g / 1kg Cartons & Pouches", false),
  p("nb-garam-masala", "garam-masala", L("Garam Masala Blend", "Garam Masala authentique", "Garam Masala Gewürzmischung", "गरम मसाला (शाही)"), "spices-masalas", undefined, "Authentic Spice Blend", "Aromatic Powder", "50g / 100g / 500g / 1kg Pouches", true),
  p("nb-kitchen-king-masala", "kitchen-king-masala", L("Kitchen King Masala", "Kitchen King Masala", "Kitchen King Masala", "किचन किंग मसाला"), "spices-masalas", undefined, "All-purpose Vegetable Blend", "Ground Blend", "50g / 100g / 500g Pouches", false),
  p("nb-pav-bhaji-masala", "pav-bhaji-masala", L("Pav Bhaji Masala", "Pav Bhaji Masala", "Pav Bhaji Masala", "पाव भाजी मसाला"), "spices-masalas", undefined, "Mumbai Style Blend", "Ground Blend", "50g / 100g / 500g Pouches", false),
  p("nb-chat-masala", "chat-masala", L("Chat Masala", "Chat Masala", "Chaat Masala", "चाट मसाला"), "spices-masalas", undefined, "Tangy Seasoning Blend", "Ground Blend", "50g / 100g / 500g Containers & Pouches", false),

  // 3. DRY FRUITS & NUTS (Page 4)
  p("nb-almonds", "almonds", L("Almonds (Badam)", "Amandes entières", "Mandeln (Badam)", "बादाम गिरी"), "dry-fruits-nuts", undefined, "Raw / Roasted Kernels", "Whole Kernels (California / Mamra / Gurbandi)", "10kg / 25kg Cartons | 250g / 500g / 1kg Pouches", true),
  p("nb-cashew-nuts", "cashew-nuts", L("Cashew Nuts (Kaju)", "Noix de cajou", "Cashewkerne (Kaju)", "काजू (W180, W240, W320)"), "dry-fruits-nuts", undefined, "Whole / Split Cashews", "W180 | W240 | W320 | W400 | Pieces", "10kg / 20kg Vacuum Tins & Pouches", true),
  p("nb-walnut-kernels", "walnut-kernels", L("Walnut Kernels (Akhrot Giri)", "Cerneaux de noix", "Walnusskerne (Akhrot)", "अखरोट गिरी"), "dry-fruits-nuts", undefined, "Kashmir / Imported Walnut", "Halves | Quarters | Broken", "10kg Vacuum Boxes | Retail Pouches", true),
  p("nb-pistachios", "pistachios", L("Pistachios (Pista)", "Pistaches", "Pistazien (Pista)", "पिस्ता (रोस्टेड / साल्टेड / सादा)"), "dry-fruits-nuts", undefined, "In-shell / Shelled", "Roasted & Salted | Plain Raw", "10kg Cartons | Pouches", true),
  p("nb-raisins", "raisins", L("Golden Raisins (Kishmish)", "Raisins secs dorés", "Goldene Rosinen (Kishmish)", "गोल्डन किशमिश"), "dry-fruits-nuts", undefined, "Dried Indian Grapes", "Golden Long / Round", "10kg / 15kg Cartons | Retail Packs", true),
  p("nb-black-raisins", "black-raisins", L("Black Raisins", "Raisins secs noirs", "Schwarze Rosinen", "काली किशमिश (मुनक्का)"), "dry-fruits-nuts", undefined, "Dried Black Grapes", "Seedless / With Seeds", "10kg Cartons | Retail Packs", false),
  p("nb-dried-apricots", "dried-apricots", L("Dried Apricots (Khubani)", "Abricots secs", "Getrocknete Aprikosen (Khubani)", "सूखी खुबानी"), "dry-fruits-nuts", undefined, "Whole Pitted", "Whole Pitted Sun-dried", "10kg Cartons | Retail Packs", false),
  p("nb-dates", "dates", L("Premium Dates (Khajoor)", "Dattes de qualité supérieure", "Premium-Datteln (Khajoor)", "प्रीमियम खजूर"), "dry-fruits-nuts", undefined, "Whole Dates", "Wet Dates | Dry Dates (Chhuara)", "5kg / 10kg Boxes | Retail Packs", false),
  p("nb-figs", "figs", L("Dried Figs (Anjeer)", "Figues séchées", "Getrocknete Feigen (Anjeer)", "सूखे अंजीर"), "dry-fruits-nuts", undefined, "Garland / Pressed", "Garland Strung | Flat Pack", "5kg / 10kg Boxes | Pouches", true),
  p("nb-dried-cranberries", "dried-cranberries", L("Dried Cranberries", "Canneberges séchées", "Getrocknete Cranberries", "सूखी क्रैनबेरी"), "dry-fruits-nuts", undefined, "Whole / Sliced", "Sliced Sweetened", "11.34kg Boxes | Retail Pouches", false),
  p("nb-dried-blueberries", "dried-blueberries", L("Dried Blueberries", "Myrtilles séchées", "Getrocknete Blaubeeren", "सूखी ब्लूबेरी"), "dry-fruits-nuts", undefined, "Whole Berries", "Whole Sweetened", "10kg Boxes | Retail Pouches", false),
  p("nb-munakka", "munakka", L("Munakka (Large Raisins)", "Munakka (Gros raisins secs)", "Munakka (Große Rosinen)", "मुनक्का"), "dry-fruits-nuts", undefined, "Large Sun-dried Grapes", "With Seeds / Seedless", "10kg Cartons | Retail Pouches", false),
  p("nb-mixed-dry-fruits", "mixed-dry-fruits", L("Mixed Dry Fruits Delight", "Mélange de fruits secs", "Trockenfrucht-Mischung", "मिक्स ड्राई फ्रूट्स डिलाइट"), "dry-fruits-nuts", undefined, "Custom Nut & Fruit Mix", "Almonds, Cashews, Pistachios, Berries", "Stand-up Pouches | PET Jars | Gift Boxes", true),
  p("nb-prunes", "prunes", L("Prunes (Dried Plums)", "Pruneaux séchés", "Getrocknete Pflaumen (Pflaumen)", "सूखे आलूबुखारा (प्रून्स)"), "dry-fruits-nuts", undefined, "Pitted Prunes", "Pitted", "10kg Boxes | Pouches", false),
  p("nb-green-raisins", "green-raisins", L("Green Raisins (Kishmish)", "Raisins verts", "Grüne Rosinen", "हरी किशमish"), "dry-fruits-nuts", undefined, "Long Green Grapes", "Long Green Premium", "10kg Cartons | Pouches", false),

  // 4. MAKHANA / FOX NUTS (Page 5)
  p("nb-natural-white-makhana", "natural-white-makhana", L("Natural White Makhana (Plain Fox Nuts)", "Makhana blanche naturelle (Graines de lotus)", "Natürliche weiße Makhana (Lotuskerne)", "प्राकृतिक सफेद मखाना (सादा)"), "makhana", undefined, "Unroasted Popped Lotus Seeds", "4 Sutta | 5 Sutta | 6 Sutta Premium Grade", "10kg Bulk Bags | 100g / 250g / 500g Stand-up Pouches", true),
  p("nb-roasted-makhana", "roasted-makhana", L("Roasted Makhana (Lightly Salted)", "Makhana grillée", "Geröstete Makhana", "रोस्टेड मखाना"), "makhana", undefined, "Slow Roasted Popped Seeds", "Roasted & Crispy", "50g / 100g Nitrogen Flushed Pouches | PET Jars", true),
  p("nb-peri-peri-makhana", "peri-peri-makhana", L("Peri Peri Makhana", "Makhana saveur Peri Peri", "Peri Peri Makhana", "पेरी पेरी मखाना"), "makhana", undefined, "Seasoned Roasted Fox Nuts", "Tangy & Spicy Peri Peri", "50g / 80g / 100g Printed Pouches | PET Jars", true),
  p("nb-cream-onion-makhana", "cream-onion-makhana", L("Cream & Onion Makhana", "Makhana Crème & Oignon", "Cream & Onion Makhana", "क्रीम एंड अनियन मखाना"), "makhana", undefined, "Flavoured Roasted Fox Nuts", "Rich Sour Cream & Spring Onion", "50g / 80g / 100g Pouches | Jars", true),
  p("nb-cheese-makhana", "cheese-makhana", L("Cheddar Cheese Makhana", "Makhana au Fromage", "Käse Makhana", "चीज़ मखाना"), "makhana", undefined, "Cheesy Roasted Fox Nuts", "Savory Cheddar Seasoning", "50g / 80g / 100g Pouches | Jars", false),
  p("nb-salt-pepper-makhana", "salt-pepper-makhana", L("Salt & Pepper Makhana", "Makhana Sel & Poivre", "Salz & Pfeffer Makhana", "सॉल्ट एंड पेपर मखाना"), "makhana", undefined, "Seasoned Fox Nuts", "Sea Salt & Crushed Black Pepper", "50g / 80g / 100g Pouches", false),
  p("nb-masala-makhana", "masala-makhana", L("Desi Masala Makhana", "Makhana épices indiennes", "Indisch gewürzte Makhana", "देसी मसाला मखाना"), "makhana", undefined, "Traditional Spiced Fox Nuts", "Authentic Indian Chatpata Masala", "50g / 80g / 100g Pouches", true),
  p("nb-tandoori-makhana", "tandoori-makhana", L("Tandoori Flavoured Makhana", "Makhana saveur Tandoori", "Tandoori Makhana", "तंदूरी मखाना"), "makhana", undefined, "Smoky Baked Seasoning", "Smoky Tandoori Tikka Flavour", "50g / 80g / 100g Pouches", false),
  p("nb-pizza-makhana", "pizza-makhana", L("Italian Pizza Makhana", "Makhana saveur Pizza italienne", "Italienische Pizza Makhana", "इटालियन पिज़्ज़ा मखाना"), "makhana", undefined, "Herb Seasoned Fox Nuts", "Oregano, Basil & Tomato Seasoning", "50g / 80g / 100g Pouches", false),
  p("nb-himalayan-salt-makhana", "himalayan-salt-makhana", L("Pink Himalayan Salt Makhana", "Makhana au sel rose de l'Himalaya", "Himalaya-Salz Makhana", "हिमालयन पिंक साल्ट मखाना"), "makhana", undefined, "Pure Mineral Salt Seasoned", "Pink Himalayan Rock Salt", "50g / 80g / 100g Pouches", false),
  p("nb-mint-makhana", "mint-makhana", L("Pudina / Mint Makhana", "Makhana à la menthe", "Minz-Makhana", "पुदीना मखाना"), "makhana", undefined, "Refreshing Herb Seasoning", "Refreshing Mint Pudina", "50g / 80g / 100g Pouches", false),
  p("nb-chocolate-makhana", "chocolate-makhana", L("Dark Chocolate Makhana", "Makhana enrobée de chocolat", "Schokoladen-Makhana", "डार्क चॉकलेट मखाना"), "makhana", undefined, "Chocolate Coated Popped Nuts", "Rich Dark Cocoa Glaze", "50g / 100g Sealed Tins & Pouches", true),

  // 5. PUMPKIN & POPPY SEEDS (Page 6)
  p("nb-raw-pumpkin-seeds", "raw-pumpkin-seeds", L("Raw Pumpkin Seeds (Green AAA)", "Graines de courge vertes crues", "Rohe grüne Kürbiskerne (AAA)", "कच्चे कद्दू के बीज (हरे)"), "seeds", undefined, "Raw Unroasted Seeds", "AAA Grade Shine Skin / GWS", "25kg Multi-wall Paper Bags | 250g / 500g / 1kg Pouches", true),
  p("nb-roasted-pumpkin-seeds-natural", "roasted-pumpkin-seeds-natural", L("Roasted Pumpkin Seeds (Natural Plain)", "Graines de courge grillées nature", "Geröstete Kürbiskerne (Natur)", "रोस्टेड कद्दू के बीज (सादा)"), "seeds", undefined, "Dry Roasted Seeds", "Natural Crunchy", "10kg / 25kg Bags | Retail Pouches", true),
  p("nb-roasted-pumpkin-seeds-salted", "roasted-pumpkin-seeds-salted", L("Roasted Pumpkin Seeds (Salted)", "Graines de courge grillées et salées", "Geröstete gesalzene Kürbiskerne", "रोस्टेड कद्दू के बीज (नमकीन)"), "seeds", undefined, "Roasted with Sea Salt", "Lightly Salted", "10kg Bags | Retail Pouches | Jars", false),
  p("nb-roasted-pumpkin-seeds-peri-peri", "roasted-pumpkin-seeds-peri-peri", L("Peri Peri Roasted Pumpkin Seeds", "Graines de courge Peri Peri", "Peri Peri Kürbiskerne", "पेरी पेरी रोस्टेड कद्दू के बीज"), "seeds", undefined, "Spicy Seasoned Seeds", "Tangy Peri Peri Seasoned", "Retail Pouches | Stand-up Bags", false),
  p("nb-roasted-pumpkin-seeds-herbs", "roasted-pumpkin-seeds-herbs", L("Herbs & Spices Pumpkin Seeds", "Graines de courge herbes et épices", "Kräuter- & Gewürz-Kürbiskerne", "हर्ब्स और स्पाइसेस कद्दू के बीज"), "seeds", undefined, "Herb Seasoned Seeds", "Italian Herbs & Garlic", "Retail Pouches | Stand-up Bags", false),
  p("nb-whole-poppy-seeds", "whole-poppy-seeds", L("Whole Poppy Seeds (White Khas Khas)", "Graines de pavot blanc entières (Khas Khas)", "Ganze weiße Mohnsamen (Khas Khas)", "सफेद खसखस (साबुत पोस्त दाना)"), "seeds", undefined, "100% Pure Indian White Poppy", "100% Natural Unprocessed", "25kg / 50kg Double PP Bags | 500g / 1kg Pouches", true),
  p("nb-sortex-poppy-seeds", "sortex-poppy-seeds", L("Sortex Cleaned Poppy Seeds", "Graines de pavot nettoyées par Sortex", "Sortex-gereinigter weißer Mohn", "सॉर्टेक्स-क्लीन्ड खसखस"), "seeds", undefined, "Machine Cleaned & Sorted", "99.9% Purity Sortex Clean", "25kg Bags | Vacuum Packed Bags", true),
  p("nb-premium-poppy-seeds", "premium-poppy-seeds", L("Export Premium Poppy Seeds", "Graines de pavot qualité premium export", "Premium-Exportqualität Mohn", "प्रीमियम एक्सपोर्ट ग्रेड खसखस"), "seeds", undefined, "Extra Clean Bold Seeds", "Uniform Size Bold Export Quality", "25kg / 50kg Bags", false),

  // 6. TEA & BEVERAGES (Page 7)
  p("nb-black-tea", "black-tea", L("Assam & Darjeeling Black Tea", "Thé noir d'Assam et Darjeeling", "Assam- & Darjeeling-Schwarztee", "असम और दार्जिलिंग ब्लैक टी"), "tea-beverages", undefined, "CTC / Orthodox Whole Leaf", "CTC (BOP, BP, OF, Dust) | Whole Leaf FTGFOP", "25kg / 50kg Paper Sacks | 250g / 500g / 1kg Caddies & Pouches", true),
  p("nb-green-tea", "green-tea", L("Pure Green Tea (Leaf & Tea Bags)", "Thé vert pur (Feuilles et sachets)", "Reiner Grüner Tee (Blatt & Beutel)", "प्योर ग्रीन टी (पत्ती और बैग)"), "tea-beverages", undefined, "High Altitude Green Tea", "Loose Leaf | Pyramid Tea Bags", "10kg Bulk Cartons | 25/50/100 count Tea Bag Boxes", true),
  p("nb-masala-chai-tea", "masala-chai-tea", L("Traditional Spiced Masala Chai", "Thé noir épicé Masala Chai", "Traditioneller Masala Chai Gewürztee", "पारंपरिक मसाला चाय (कड़क)"), "tea-beverages", undefined, "Tea with Natural Cardamom, Cinnamon & Ginger", "Spiced Tea Leaves", "250g / 500g / 1kg Foil Pouches | Tins", true),
  p("nb-herbal-tea", "herbal-tea", L("Herbal Wellness & Ayurvedic Teas", "Infusions bien-être et ayurvédiques", "Kräuter- & Ayurvedatee-Mischungen", "हर्बल और आयुर्वेदिक वेलनेस टी"), "tea-beverages", undefined, "Caffeine-free Botanicals", "Chamomile, Tulsi, Ashwagandha, Hibiscus", "Pyramid Tea Bags | Stand-up Pouches", false),
  p("nb-lemon-tea", "lemon-tea", L("Instant Lemon Tea Premix", "Préparation pour thé glacé au citron", "Instant-Zitronentee-Mischung", "इंस्टेंट लेमन टी प्रीमिक्स"), "tea-beverages", undefined, "Soluble Instant Tea with Lemon", "Hot & Cold Soluble", "500g / 1kg Vending Pouches | Sachets", false),
  p("nb-ginger-tea", "ginger-tea", L("Instant Ginger Tea Premix (Adrak Chai)", "Thé au gingembre instantané", "Instant-Ingwertee-Mischung", "इंस्टेंट अदरक चाय प्रीमिक्स"), "tea-beverages", undefined, "Instant Tea with Real Ginger Extracts", "Ready to Mix", "500g / 1kg Pouches | Single Serve Sticks", false),
  p("nb-masala-chai-instant-premix", "masala-chai-instant-premix", L("3-in-1 Instant Masala Chai Premix", "Prémélange instantané 3-en-1 Masala Chai", "3-in-1 Instant Masala Chai Premix", "3-इन-1 इंस्टेंट मसाला चाय प्रीमिक्स"), "tea-beverages", undefined, "Ready-to-drink with Milk & Sugar", "3-in-1 Premix (Tea + Milk + Spices)", "1kg Vending Bags | 14g Single Serve Sticks (10/20 count)", true),
  p("nb-green-tea-instant-premix", "green-tea-instant-premix", L("Instant Green Tea Extract Premix", "Prémélange instantané de thé vert", "Instant-Grüntee-Extrakt", "इंस्टेंट ग्रीन टी प्रीमिक्स"), "tea-beverages", undefined, "Soluble Green Tea Powder", "Sugar-Free / Lightly Sweetened", "Stick Packs | 500g Jars", false),
  p("nb-lemongrass-tea-instant-premix", "lemongrass-tea-instant-premix", L("Instant Lemongrass Detox Tea", "Thé détox à la citronnelle", "Instant-Zitronengras-Detox-Tee", "इंस्टेंट लेमनग्रास डिटॉक्स टी"), "tea-beverages", undefined, "Lemongrass & Herbal Extracts", "Soluble Premix", "Stick Packs | Pouches", false),
  p("nb-turmeric-latte-instant-premix", "turmeric-latte-instant-premix", L("Golden Turmeric Latte (Haldi Doodh)", "Lait doré au curcuma (Haldi Doodh)", "Goldene Milch / Kurkuma Latte", "गोल्डन टरमरिक लाते (हल्दी दूध)"), "tea-beverages", undefined, "Turmeric, Black Pepper, Cardamom & Milk Solids", "Instant Golden Milk Mix", "250g / 500g Tins & Pouches", true),
  p("nb-coffee-premix", "coffee-premix", L("South Indian Filter Coffee & Instant Premix", "Café filtre indien et prémélange instantané", "Indischer Filterkaffee & Instant-Mischung", "साउथ इंडियन फ़िल्टर कॉफ़ी और प्रीमिक्स"), "tea-beverages", undefined, "Chicory / Pure Coffee Blend", "Filter Coffee Roast & Ground | 3-in-1 Instant", "1kg Vending Pouches | 500g Vacuum Packs", false),
  p("nb-hot-chocolate-instant-premix", "hot-chocolate-instant-premix", L("Creamy Hot Chocolate Premix", "Chocolat chaud crémeux en poudre", "Cremiges Trinkschokoladen-Pulver", "क्रीमी हॉट चॉकलेट प्रीमिक्स"), "tea-beverages", undefined, "Dutch Processed Cocoa & Dairy", "Rich Creamy Powder", "1kg Bags | 250g Retail Tins", false),

  // 7. RICE (Page 8)
  p("nb-1121-sella-basmati-rice", "1121-sella-basmati-rice", L("1121 Golden / Creamy Sella Basmati Rice", "Riz Basmati 1121 Sella doré", "1121 Golden / Creamy Sella Basmati Reis", "1121 सेला बासमती चावल (गोल्डन / क्रीमी)"), "rice", undefined, "Extra Long Grain (8.35mm+ Average)", "Golden Sella | Creamy White Sella", "10kg / 20kg / 25kg / 50kg Non-Woven & BOPP Bags", true),
  p("nb-1121-white-basmati-rice", "1121-white-basmati-rice", L("1121 Raw White Steam Basmati Rice", "Riz Basmati 1121 vapeur blanc", "1121 Dampf-Basmati-Reis Weiß", "1121 स्टीम / कच्चा बासमती चावल"), "rice", undefined, "Aged Extra Long Slender Grain", "Raw White | Steam", "10kg / 20kg / 25kg / 50kg Bags", true),
  p("nb-1509-sella-basmati-rice", "1509-sella-basmati-rice", L("1509 Sella & Steam Basmati Rice", "Riz Basmati 1509 Sella et vapeur", "1509 Sella & Dampf-Basmati-Reis", "1509 सेला और स्टीम बासमती चावल"), "rice", undefined, "Long Grain (8.30mm+)", "Golden Sella | White Sella | Steam", "25kg / 50kg Bags", true),
  p("nb-pusa-basmati-rice-1401", "pusa-basmati-rice-1401", L("Pusa Basmati Rice (1401 Steam & Raw)", "Riz Basmati Pusa 1401", "Pusa Basmati Reis (1401)", "पूसा बासमती चावल (1401)"), "rice", undefined, "Traditional Aromatic Grain", "Steam | Sella | Raw", "25kg / 50kg PP Bags", false),
  p("nb-sharbati-basmati-rice", "sharbati-basmati-rice", L("Sharbati Basmati Rice", "Riz Basmati Sharbati", "Sharbati Basmati Reis", "शरबती बासमती चावल"), "rice", undefined, "Economical Long Grain", "Steam | Sella | Raw White", "25kg / 50kg PP Bags", false),
  p("nb-brown-basmati-rice", "brown-basmati-rice", L("Whole Grain Brown Basmati Rice", "Riz Basmati complet brun", "Vollkorn-Basmati-Reis Braun", "ब्राउन बासमती चावल (अनपॉलिश्ड)"), "rice", undefined, "Unpolished High Fiber Grain", "100% Whole Grain Brown", "1kg / 5kg / 25kg Bags", true),
  p("nb-ir-64-parboiled-rice", "ir-64-parboiled-rice", L("IR 64 Parboiled Rice (5% / 25% Broken)", "Riz étuvé IR 64", "IR 64 Parboiled Reis", "IR 64 उबला / उसना चावल"), "rice", undefined, "Non-Basmati Long Grain", "5% Broken | 25% Broken | 100% Broken", "25kg / 50kg PP Bags for African & Middle East Export", true),
  p("nb-ir-64-white-rice", "ir-64-white-rice", L("IR 64 Raw White Rice", "Riz blanc IR 64", "IR 64 Weißer Rohreis", "IR 64 कच्चा सफेद चावल"), "rice", undefined, "Non-Basmati Medium/Long Grain", "5% Broken | 15% Broken", "25kg / 50kg PP Bags", false),
  p("nb-swarna-rice", "swarna-rice", L("Swarna (MTU 1010) Parboiled & Raw Rice", "Riz Swarna (MTU 1010)", "Swarna (MTU 1010) Reis", "स्वर्णा (MTU 1010) चावल"), "rice", undefined, "Medium Grain Staple Rice", "Parboiled | Raw", "25kg / 50kg PP Bags", false),
  p("nb-sona-masoori-rice", "sona-masoori-rice", L("Sona Masoori Rice (Raw & Steam)", "Riz Sona Masoori", "Sona Masoori Reis", "सोना मसूरी चावल"), "rice", undefined, "Aromatic Lightweight Medium Grain", "Aged Raw | Steam", "10kg / 20kg / 25kg / 50kg Bags", true),
  p("nb-ponni-rice", "ponni-rice", L("Ponni Boiled & Raw Rice", "Riz Ponni étuvé et cru", "Ponni Gekochter & Rohreis", "पोन्नी चावल (उबला व कच्चा)"), "rice", undefined, "South Indian Staple Rice", "Boiled | Raw White", "25kg / 50kg PP Bags", false),
  p("nb-parboiled-rice", "parboiled-rice", L("Short & Medium Grain Parboiled Rice", "Riz étuvé grains courts et moyens", "Kurz- & Mittelkorn Parboiled Reis", "पारबॉयल्ड चावल (मोटा / मध्यम)"), "rice", undefined, "Hydrothermally Processed", "Custom Broken %", "25kg / 50kg PP Bags", false),

  // 8. HANDICRAFT PRODUCTS (Page 9)
  p("nb-wooden-handicrafts", "wooden-handicrafts", L("Handcrafted Wooden Décor & Figurines", "Artisanat en bois sculpté et figurines", "Handgefertigte Holzdekoration & Figuren", "लकड़ी के हस्तशिल्प और नक्काशीदार मूर्तियां"), "handicraft-products", undefined, "Sheesham / Teak / Mango Wood", "Carved Boxes, Animal Figurines, Wall Panels", "Individual Bubble Wrapped & Master Wooden Crates", true),
  p("nb-marble-handicrafts", "marble-handicrafts", L("Marble Inlay & Stone Artifacts (Agra Inlay)", "Objets artisanaux en marbre et incrustations", "Marmor-Intarsien & Steinarbeiten", "संगमरमर की पच्चीकारी और नक्काशीदार वस्तुएं"), "handicraft-products", undefined, "Makrana White Marble & Semi-precious Stones", "Inlay Coasters, Bowls, Statues, Table Tops", "Velvet Lined Gift Boxes & Export Crates", true),
  p("nb-metal-handicrafts", "metal-handicrafts", L("Brass, Copper & Iron Metal Craft", "Artisanat d'art en laiton, cuivre et fer", "Messing-, Kupfer- & Eisen-Kunsthandwerk", "पीतल, तांबा और लोहे के धातु शिल्प"), "handicraft-products", undefined, "Pure Brass / Copper / Cast Iron", "Antique Finish Pots, Lamps, Urns, Wall Hangings", "Corrugated Protective Export Packaging", true),
  p("nb-hand-painted-items", "hand-painted-items", L("Hand Painted Ceramic & Terracotta Vases", "Vases et poteries peints à la main", "Handbemalte Keramik- & Tonvasen", "हाथ से रंगे हुए बर्तन और फूलदान"), "handicraft-products", undefined, "Ceramic & Terracotta with Enamel Paint", "Pots, Vases, Decorative Plates, Trays", "Foam Protected Master Cartons", false),
  p("nb-textile-fabric-crafts", "textile-fabric-crafts", L("Embroidered Textiles & Cushion Covers", "Textiles brodés et housses de coussin", "Bestickte Textilien & Kissenbezüge", "कढ़ाई वाले वस्त्र और कुशन कवर"), "handicraft-products", undefined, "Cotton, Silk, Jute with Zari Embroidery", "Cushion Covers, Table Runners, Wall Hangings", "Polybagged & Master Export Cartons", false),
  p("nb-rattan-wicker-crafts", "rattan-wicker-crafts", L("Rattan & Cane Wicker Baskets & Décor", "Paniers et objets décoratifs en rotin", "Rattan- & Flechtkörbe & Dekoration", "केन और रतन की टोकरियां व सजावट"), "handicraft-products", undefined, "Natural Cane & Rattan", "Storage Baskets, Planters, Trays", "Nestable Export Cartons", false),
  p("nb-jute-bamboo-crafts", "jute-bamboo-crafts", L("Eco-friendly Jute & Bamboo Lifestyle Products", "Produits écologiques en jute et bambou", "Umweltfreundliche Jute- & Bambusprodukte", "पर्यावरण-अनुकूल जूट और बांस उत्पाद"), "handicraft-products", undefined, "100% Biodegradable Jute & Bamboo", "Tote Bags, Placemats, Organizers, Coasters", "Bulk Carton Packaging", true),
  p("nb-stone-handicrafts", "stone-handicrafts", L("Soapstone & Sandstone Jali Carvings", "Sculptures en pierre et photophores", "Speckstein- & Sandstein-Skulpturen", "पत्थर की जालीदार नक्काशी व लैंप"), "handicraft-products", undefined, "Natural Agra Soapstone & Sandstone", "Lattice Candle Holders, Aromatherapy Lamps", "Foam Cushioned Export Cartons", false),
  p("nb-home-decor-gift-items", "home-decor-gift-items", L("Traditional Home Décor & Festive Gifts", "Décoration d'intérieur et cadeaux traditionnels", "Traditionelle Heimdekoration & Geschenkartikel", "पारंपरिक घरेलू सजावट और उपहार"), "handicraft-products", undefined, "Mixed Artisan Materials", "Lanterns, Photo Frames, Wall Mirrors", "Gift Boxed Master Cartons", false),
  p("nb-incense-aroma-products", "incense-aroma-products", L("Artisan Incense Burners & Aroma Diffusers", "Brûleurs d'encens et diffuseurs artisanaux", "Kunsthandwerkliche Räuchergefäße & Diffuser", "हस्तशिल्प धूपदानी और अरोमा डिफ्यूज़र"), "handicraft-products", undefined, "Brass / Soapstone / Ceramic", "Dhoop Burners, Backflow Diffusers, Oil Lamps", "Individual Boxed Cartons", false),

  // 9. ANTIQUE PRODUCTS (Page 10)
  p("nb-antique-furniture", "antique-furniture", L("Handcrafted Vintage Indian Furniture", "Meubles vintage et antiquités indiennes", "Handgefertigte indische Vintage-Möbel", "हस्तनिर्मित विंटेज और प्राचीन फर्नीचर"), "antique-products", undefined, "Reclaimed Teakwood & Distressed Brass", "Carved Cabinets, Consoles, Jharokhas", "Wooden Crated Export Protection", true),
  p("nb-antique-statues", "antique-statues", L("Vintage Brass & Bronze Statues (Nataraja, Buddha)", "Statues anciennes en laiton et bronze", "Antike Messing- & Bronzestatuen", "प्राचीन पीतल व कांस्य की मूर्तियां"), "antique-products", undefined, "Cast Brass & Lost-wax Bronze", "Nataraja, Ganesha, Buddha, Deities", "High-density Foam Protected Crates", true),
  p("nb-antique-clocks", "antique-clocks", L("Vintage Railway, Wall & Pocket Clocks", "Horloges anciennes de gare et goussets", "Antike Wand-, Bahnhofs- & Taschenuhren", "विंटेज और प्राचीन घड़ियां"), "antique-products", undefined, "Brass, Glass & Wood with Mechanical/Quartz Movements", "Double Sided Wall Clocks, Pocket Watches", "Shockproof Padded Cartons", false),
  p("nb-antique-boxes-chests", "antique-boxes-chests", L("Vintage Wooden & Brass Damchiya Chests", "Coffres et malles anciennes en bois sculpté", "Antike Holz- & Messingtruhen", "प्राचीन नक्काशीदार संदूक और बक्से"), "antique-products", undefined, "Solid Hardwood with Brass Fittings", "Dowry Chests, Jewelry Boxes, Storage Trunks", "Wooden Crates", true),
  p("nb-antique-vessels", "antique-vessels", L("Heritage Brass & Copper Vessels & Urns", "Récipients anciens en laiton et cuivre", "Historische Messing- & Kupfergefäße", "विंटेज पीतल और तांबे के कलश व बर्तन"), "antique-products", undefined, "Hand Hammered Brass & Copper", "Urns, Lassi Cups, Surahis, Cooking Pots", "Bubble Wrapped Export Cartons", false),
  p("nb-antique-lamps-lights", "antique-lamps-lights", L("Vintage Kerosene Lanterns & Hanging Lamps", "Lampes à huile et lanternes vintage", "Vintage-Laternen & Hängelampen", "विंटेज लालटेन और हैंगिंग लैंप"), "antique-products", undefined, "Glass & Antiqued Brass/Iron", "Hurricane Lanterns, Moroccan Lamps, Chandeliers", "Custom Padded Boxes", false),
  p("nb-antique-doors-panels", "antique-doors-panels", L("Antique Carved Havel Doors & Architectural Panels", "Portes anciennes sculptées et panneaux architecturaux", "Antike geschnitzte Haveli-Türen & Paneele", "प्राचीन नक्काशीदार हवेली दरवाजे और पैनल"), "antique-products", undefined, "Century-old Reclaimed Teak & Iron Spikes", "Carved Doorways, Window Shutters, Ceiling Panels", "Full Heavy-duty Wooden Crating", true),
  p("nb-antique-paintings", "antique-paintings", L("Vintage Miniature Indian Paintings", "Peintures miniatures indiennes d'époque", "Klassische indische Miniaturmalereien", "विंटेज भारतीय लघु चित्रकला"), "antique-products", undefined, "Natural Pigments on Silk / Handmade Paper", "Mughal, Rajasthani & Tanjore Style Artwork", "Framed & Unframed Acid-free Packaging", false),
  p("nb-antique-gramophones", "antique-gramophones", L("Vintage Brass Horn Gramophones", "Gramophones vintage à pavillon en laiton", "Vintage-Grammophone mit Messingtrichter", "विंटेज पीतल का ग्रामोफ़ोन"), "antique-products", undefined, "Solid Pine/Teak & Polished Brass Horn", "Working Wind-up Mechanism & Display Models", "Heavy Shock-absorbing Export Box", false),
  p("nb-antique-mirrors-frames", "antique-mirrors-frames", L("Vintage Carved Jharokha Mirrors & Frames", "Miroirs et cadres anciens sculptés", "Antike geschnitzte Spiegel & Rahmen", "विंटेज झरोखा दर्पण और फ्रेम"), "antique-products", undefined, "Distressed Wood & Beveled Mirror Glass", "Wall Mirrors, Dressing Frames", "Foam Protected Master Cartons", false),
  p("nb-antique-jewelry-accessories", "antique-jewelry-accessories", L("Vintage Tribal Silver & Brass Jewelry", "Bijoux tribaux anciens en argent et laiton", "Traditioneller Stammes- & Silberschmuck", "प्राचीन आदिवासी चांदी व पीतल के आभूषण"), "antique-products", undefined, "German Silver / Antiqued Brass / Glass Beads", "Necklaces, Kadas, Anklets, Earrings", "Jewelry Boxed Master Packaging", false),
  p("nb-antique-tools-collectibles", "antique-tools-collectibles", L("Rare Vintage Collectibles, Locks & Irons", "Objets de collection anciens, serrures et fers", "Seltene Sammlerstücke, Schlösser & Bügeleisen", "दुर्लभ प्राचीन वस्तुएं, ताले और धातु कला"), "antique-products", undefined, "Cast Iron, Brass, Bronze", "Heavy Padlocks, Coal Irons, Compass, Compasses", "Padded Cartons", false),

  // 10. INCENSE STICKS / AGARBATTI (Page 11)
  p("nb-sandalwood-incense", "sandalwood-incense", L("Chandan / Sandalwood Incense Sticks", "Bâtons d'encens au bois de santal", "Sandelholz-Räucherstäbchen (Chandan)", "चंदन अगरबत्ती (प्योर सैंडलवुड)"), "incense-sticks", undefined, "Pure Sandalwood Extract & Natural Resins", "Charcoal Free / Natural Bamboo Core", "Hexa Packs (6, 8, 10, 12 Sticks) | Square Packs | 1kg Loose Bulk", true),
  p("nb-jasmine-incense", "jasmine-incense", L("Chameli / Jasmine Flora Incense Sticks", "Bâtons d'encens au jasmin", "Jasmin-Räucherstäbchen (Chameli)", "चमेली अगरबत्ती (फ्लोरल जैस्मीन)"), "incense-sticks", undefined, "Natural Jasmine Essential Oil", "Long-lasting Flora Fragrance", "Hexa Packs | Square Packs | Bulk Loose", false),
  p("nb-lavender-incense", "lavender-incense", L("Calming Lavender Incense Sticks", "Bâtons d'encens à la lavande", "Lavendel-Räucherstäbchen", "लैवेंडर अगरबत्ती (तनावमुक्ति)"), "incense-sticks", undefined, "Therapeutic Lavender Extracts", "Relaxing Aromatherapy", "Hexa Packs | Square Packs | Bulk", false),
  p("nb-rose-incense", "rose-incense", L("Gulab / Rose Petal Incense Sticks", "Bâtons d'encens à la rose", "Rosen-Räucherstäbchen (Gulab)", "गुलाब अगरबत्ती"), "incense-sticks", undefined, "Damask Rose Essence", "Rich Sweet Floral Scent", "Hexa Packs | Square Packs | Bulk", true),
  p("nb-mogra-incense", "mogra-incense", L("Mogra / Arabian Jasmine Incense Sticks", "Bâtons d'encens au mogra", "Mogra-Räucherstäbchen", "मोगरा अगरबत्ती (शाही सुगंध)"), "incense-sticks", undefined, "Mogra Flower Extracts", "Intense Floral Fragrance", "Hexa Packs | Square Packs | Bulk", false),
  p("nb-frankincense-incense", "frankincense-incense", L("Loban / Frankincense Temple Incense", "Bâtons d'encens à l'oliban (Loban)", "Weihrauch-Räucherstäbchen (Loban)", "लोबान अगरबत्ती (शुद्ध गूगल/लोबान)"), "incense-sticks", undefined, "Natural Gum Resins & Benzoin", "Spiritual & Purifying Aroma", "Hexa Packs | Zipper Pouches | Bulk", true),
  p("nb-patchouli-incense", "patchouli-incense", L("Earthy Patchouli Incense Sticks", "Bâtons d'encens au patchouli", "Patschuli-Räucherstäbchen", "पैचौली अगरबत्ती"), "incense-sticks", undefined, "Pure Patchouli Leaf Oil", "Earthy Musky Long Lasting", "Hexa Packs | Square Packs | Bulk", false),
  p("nb-nag-champa-incense", "nag-champa-incense", L("Classic Nag Champa Masala Agarbatti", "Encens traditionnel Nag Champa", "Klassische Nag Champa Räucherstäbchen", "नाग चंपा मसाला अगरबत्ती (क्लासिक)"), "incense-sticks", undefined, "Frangipani & Sandalwood Herbal Paste", "Hand-rolled Masala Sticks", "15g / 40g / 100g / 250g Packs | Bulk Loose", true),

  // 11. PAPER PRODUCTS & PACKAGING (Page 12)
  p("nb-paper-cups", "paper-cups", L("Single & Double Wall Eco Paper Cups", "Gobelets en papier simple et double paroi", "Ein- & doppelwandige Papierbecher", "सिंगल व डबल वॉल पेपर कप"), "paper-products", undefined, "Food Grade PE/PLA Coated Paperboard", "4oz | 6oz | 8oz | 12oz | 16oz | Ripple Wall", "1000 / 2000 pcs per Master Carton | Custom Printing", true),
  p("nb-paper-bowls", "paper-bowls", L("Leak-proof Paper Soup & Salad Bowls", "Bols en papier étanches pour soupes et salades", "Auslaufsichere Papierschalen", "लीक-प्रूफ पेपर बाउल (सूप और सलाद)"), "paper-products", undefined, "Heavy-duty Food Grade Paperboard", "250ml | 500ml | 750ml | 1000ml | 1300ml", "500 pcs per Carton | Lids Available", true),
  p("nb-paper-plates", "paper-plates", L("Disposable Biodegradable Paper Plates", "Assiettes en papier biodégradables", "Biologisch abbaubare Papierteller", "डिस्पोजेबल पेपर प्लेट्स (राउंड व कंपार्टमेंट)"), "paper-products", undefined, "Virgin Food Board / Bagasse Paper", "6 inch | 8 inch | 10 inch | 12 inch (Compartment)", "Shrink Wrapped Sleeves in Master Carton", false),
  p("nb-paper-lids", "paper-lids", L("Paper & Compostable Cup Lids", "Couvercles en papier et compostables", "Kompostierbare Becherdeckel aus Papier", "पेपर और बायो-कंपोस्टेबल ढक्कन"), "paper-products", undefined, "Paper / Bagasse / PLA", "Sip-through, Flat, Dome & Vented (80mm / 90mm)", "1000 pcs per Master Carton", false),
  p("nb-paper-bags", "paper-bags", L("Kraft Paper Bags with Twisted Handles", "Sacs en papier Kraft avec poignées torsadées", "Kraftpapiertüten mit gedrehten Griffen", "क्राफ्ट पेपर बैग (हैंडल वाले)"), "paper-products", undefined, "Brown / White Kraft Paper (80 - 150 GSM)", "Small | Medium | Large | Grocery | Gift Bags", "250 / 500 pcs per Carton | Custom Logo Print", true),
  p("nb-food-containers", "food-containers", L("Kraft Paper Food Containers & Lunch Boxes", "Boîtes repas et conteneurs en papier Kraft", "Kraftpapier-Lebensmittelbehälter", "क्राफ्ट पेपर फ़ूड कंटेनर व लंच बॉक्स"), "paper-products", undefined, "Grease-resistant Food Board", "500ml | 750ml | 1000ml (Folded / Window Lid)", "200 / 400 pcs per Master Carton", true),
  p("nb-tissue-napkins", "tissue-napkins", L("Soft Absorbent Paper Tissues & Napkins", "Serviettes et mouchoirs en papier doux", "Saugfähige Papierservietten & Tücher", "पेपर टिशू और नैपकिन (1-प्लाई, 2-प्लाई)"), "paper-products", undefined, "100% Virgin Pulp", "1 Ply | 2 Ply (27x27cm, 30x30cm, 40x40cm, Dispenser Pop-up)", "100 pcs per Pack, 20-50 Packs per Carton", false),
  p("nb-paper-straws-stirrers", "paper-straws-stirrers", L("Eco Paper Straws & Wooden Stirrers", "Pailles en papier et agitateurs en bois", "Öko-Papierstrohhalme & Holzrührer", "इको पेपर स्ट्रॉ और लकड़ी के स्टिरर"), "paper-products", undefined, "Food Grade Biodegradable Paper & Birchwood", "6mm, 8mm, 10mm (Smooth & Shake Straws) | 110mm, 140mm Stirrers", "100/250 pcs Boxed, 5000 pcs per Master Carton", false),
  p("nb-paper-wraps-sheets", "paper-wraps-sheets", L("Grease-Resistant Burger & Butter Paper Wraps", "Papiers d'emballage anti-graisse pour burgers", "Fettbeständiges Einschlagpapier", "ग्रीसप्रूफ बर्गर और बटर पेपर रैप्स"), "paper-products", undefined, "Food Grade Bleached / Unbleached Greaseproof Paper", "Pre-cut Sheets (10x10\", 12x12\") | Rolls", "1000 sheets per Ream | Custom Print", false),
  p("nb-baking-cups-moulds", "baking-cups-moulds", L("Heat-Resistant Baking Cups & Muffin Moulds", "Moules de cuisson et caissettes à muffins", "Hitzebeständige Backförmchen", "बेकिंग कप और मफिन मोल्ड्स"), "paper-products", undefined, "Silicone Treated Baking Paper (Oven Safe up to 220°C)", "Standard Muffin, Tulip Cups, Loaf Liners", "Bulk Pack Cartons", false),
  p("nb-paper-trays-boats", "paper-trays-boats", L("Disposable Paper Trays & Food Boats", "Barquettes et plateaux en papier pour snacking", "Papierschalen & Snack-Schiffchen", "पेपर स्नैक ट्रे और फ़ूड बोट्स"), "paper-products", undefined, "Heavy Grease-Resistant Board", "Sizes: #100, #200, #300, #500 Food Boats", "500 / 1000 pcs per Carton", false),
  p("nb-paper-rolls-towels", "paper-rolls-towels", L("Commercial Kitchen Towel & Hand Roll Towels", "Rouleaux essuie-tout et essuie-mains", "Küchenrollen & Handtuchrollen", "किचन टॉवल रोल और हैंड रोल"), "paper-products", undefined, "High Absorbency Embossed Virgin Pulp", "Centerfeed Rolls, HRT Rolls, Kitchen 2-Roll Packs", "Shrink Wrapped Master Bundles", false),

  // 12. FESTIVE & DIWALI (Preserved & Enhanced)
  p("p1", "decorative-clay-hatri", L("Decorative Clay Hatri", "Hatri en argile décoratif", "Dekorativer Ton-Hatri", "सजावटी मिट्टी हटरी"), "diwali-items", undefined, "Terracotta clay", "Traditional Festive Decor", "Export Safe Foam Packed", false),
  p("p2", "decorative-diya-plate", L("Decorative Diya Plate", "Assiette diya décorative", "Dekorative Diya-Schale", "सजावटी दीया प्लेट"), "diwali-items", undefined, "Clay / Metal", "Hand Decorated Diya Platter", "Gift Boxed Export Packaging", false),
  p("p3", "decorative-terracotta-lantern", L("Decorative Terracotta Lantern", "Lanterne en terre cuite", "Terrakotta-Laterne", "सजावटी टेराकोटा लालटेन"), "diwali-items", undefined, "Terracotta", "Hanging & Tabletop Lantern", "Individual Boxed", false),
  p("p4", "hand-painted-small-temple", L("Hand Painted Small Wooden Temple", "Petit temple en bois peint à la main", "Handbemalter kleiner Holztempel", "हाथ से रंगा हुआ छोटा मंदिर"), "diwali-items", undefined, "Wood & Enamel", "Pooja Mandir", "Padded Export Wooden Crate", false),
  p("p5", "karwa-chauth-thali-set", L("Karwa Chauth Decorated Thali Set", "Set Thali décoré Karwa Chauth", "Dekoriertes Karwa Chauth Thali-Set", "करवा चौथ सजावटी थाली सेट"), "diwali-items", undefined, "Stainless Steel & Velvet/Gota", "Thali, Channi, Lota Complete Set", "Boxed Gift Set", false),
  p("p6", "laxmi-ganesh-statue", L("Laxmi Ganesh Idol Set", "Statues de Laxmi et Ganesh", "Laxmi & Ganesh Statuen-Set", "लक्ष्मी गणेश मूर्ति सेट"), "diwali-items", undefined, "Clay / Terracotta / Polyresin", "Festive Pooja Idols", "Safe Foam Cushion Box", false),
  p("p7", "matki-wax-diyas", L("Matki Wax Diyas (Set of 4 / 6 / 12)", "Diyas en cire Matki", "Matki Wachs-Diyas", "मटकी वैक्स दीये"), "diwali-items", undefined, "Clay Matki with Scented Wax", "Pre-filled Wax Diyas", "Transparent Boxed Sets", false),
  p("p8", "non-wax-diya", L("Traditional Handmade Non-Wax Diyas", "Diyas traditionnels sans cire", "Traditionelle Ton-Diyas", "पारंपरिक मिट्टी के दीये (कच्चे/पके)"), "diwali-items", undefined, "100% Natural Red Clay", "Plain & Handpainted Diyas", "Master Cartons with Straw/Paper Padding", false),
  p("p9", "terracotta-cup", L("Terracotta Kulhad / Tea Cups", "Kulhad en terre cuite pour thé", "Terrakotta-Kulhad Teetassen", "टेराकोटा कुल्हड़ (मिट्टी के कप)"), "diwali-items", undefined, "Natural Fired Clay", "Traditional Chai Kulhad (100ml - 200ml)", "Bulk Export Crates", false),
  p("p10", "wax-diya", L("Scented Floating Wax Diyas", "Diyas flottants en cire parfumée", "Duftende schwimmende Wachs-Diyas", "वैक्स फ्लोटिंग दीये"), "diwali-items", undefined, "Terracotta & Wax", "Assorted Colours & Scents", "Retail Blister Packs", false),

  // 13. SPECIALTY GROCERY (Preserved & Enhanced)
  p("p23", "food-factory-rusk", L("Food Factory Crispy Toast Rusk", "Biscottes croustillantes Food Factory", "Food Factory Rusk Zwieback", "फ़ूड फ़ैक्टरी क्रिस्पी रस्क (टोस्ट)"), "specialty-products", undefined, "Wheat Flour, Cardamom, Suji", "Premium Elaichi Toast Rusk", "200g / 400g / 800g Sealed Pouches", true),
  p("p19", "jaggery-powder", L("Pure Organic Jaggery & Jaggery Powder (Gud)", "Sucre de canne complet Jaggery et poudre", "Reines Jaggery-Rohrzuckerpulver", "शुद्ध देसी गुड़ और गुड़ पाउडर"), "specialty-products", undefined, "100% Pure Sugarcane Juice", "Powder | Cubes | Blocks", "500g / 1kg Pouch | 25kg Bulk Bags", true),
  p("p20", "amla-candies-murabba", L("Amla Candies & Sweet Amla Murabba", "Bonbons d'amla et confiserie Murabba", "Amla-Süßigkeiten & Amla Murabba", "आंवला कैंडी और आंवला मुरब्बा"), "specialty-products", undefined, "Fresh Indian Gooseberry (Amla)", "Chatpata Candy | Sweet Candy | Whole Murabba", "500g / 1kg PET Jars & Pouches", false),
  p("p11", "brahmi-badam-dry-fruit-syrup", L("Brahmi Badam Dry Fruit Syrup", "Sirop aux amandes et brahmi", "Brahmi-Badam Mandelsirup", "ब्राह्मी बादाम ड्राई फ्रूट सिरप"), "specialty-products", undefined, "Almonds, Brahmi, Saffron & Herbs", "Beverage Concentrate Sharbat", "750ml Food Grade Glass & PET Bottles", false),
  p("p12", "butterscotch-dry-fruit-syrup", L("Butterscotch Dry Fruit Syrup", "Sirop butterscotch aux fruits secs", "Butterscotch Trockenfrucht-Sirup", "बटरस्कॉच ड्राई फ्रूट सिरप"), "specialty-products", undefined, "Nuts & Butterscotch Blend", "Beverage Sharbat", "750ml Bottles", false),
  p("p13", "fruit-syrup", L("Traditional Mixed Fruit Beverage Syrup", "Sirop traditionnel aux fruits mélangés", "Traditioneller Fruchtgetränkesirup", "मिश्रित फल पेय सिरप"), "specialty-products", undefined, "Fruit Pulp & Cane Sugar", "Concentrated Sharbat", "750ml Bottles", false),
  p("p14", "jeera-syrup", L("Digestive Jeera Cumin Syrup", "Sirop digestif au cumin Jeera", "Verdauungsfördernder Jeera-Sirup", "पाचक जीरा सिरप"), "specialty-products", undefined, "Roasted Cumin & Black Salt", "Digestive Drink Concentrate", "750ml Bottles", false),
  p("p15", "kesharia-thandai-dry-fruit-syrup", L("Kesharia Thandai Dry Fruit Syrup", "Sirop Thandai au safran et fruits secs", "Kesharia Thandai Safran-Sirup", "केसरिया ठंडाई ड्राई फ्रूट सिरप"), "specialty-products", undefined, "Saffron, Almonds, Pistachios, Cardamom, Poppy Seeds", "Rich Festive Thandai Concentrate", "750ml Glass / PET Bottles", true),
  p("p17", "desi-makki-atta", L("Desi Makki Atta (Pure Yellow Corn Flour)", "Farine de maïs jaune (Makki Atta)", "Reines gelbes Maismehl (Makki Atta)", "देसी मक्की का आटा (पीला मक्का आटा)"), "specialty-products", undefined, "Stone Ground Yellow Corn", "Fine / Medium Ground", "1kg / 5kg / 25kg Bags", false),
  p("p21", "mixed-pickle", L("Traditional Indian Mixed Pickle", "Pickles indiens traditionnels mélangés", "Traditionelle indische Mixed Pickles", "पारंपरिक मिक्स अचार"), "specialty-products", undefined, "Mango, Lime, Chili, Mustard Oil & Spices", "Authentic Spiced Achar", "500g / 1kg / 5kg Jars & Food Grade Pails", false),
  p("p22", "naphthalene-moth-balls", L("Pure White Naphthalene Moth Balls", "Boules de naphtaline antimites", "Reine weiße Mottenkugeln", "नेफ़थलीन बॉल्स (कपूर/फिनाइल की गोलियां)"), "specialty-products", undefined, "99.8% Pure Naphthalene", "Grade A Pure White Balls", "100g / 200g / 500g Packs | 25kg Cartons", false),
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string) {
  return products.filter(
    (p) => p.categorySlug === categorySlug || p.subcategorySlug === categorySlug
  );
}

export function getFeaturedProducts(limit = 8) {
  return products.filter((p) => p.featured).slice(0, limit);
}

export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.categorySlug === product.categorySlug ||
          (p.subcategorySlug && p.subcategorySlug === product.subcategorySlug))
    )
    .slice(0, limit);
}

export function searchProducts(query: string, locale: string) {
  const q = query.trim().toLowerCase();
  if (!q) return products;
  return products.filter((p) => {
    const name = (p.name as Record<string, string>)[locale] || p.name.en;
    const desc = (p.description as Record<string, string>)[locale] || p.description.en;
    const tags = (p.tags || []).join(" ").toLowerCase();
    return (
      name.toLowerCase().includes(q) ||
      desc.toLowerCase().includes(q) ||
      p.categorySlug.toLowerCase().includes(q) ||
      tags.includes(q)
    );
  });
}
