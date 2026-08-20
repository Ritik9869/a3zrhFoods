import type { Category } from "@/types";

const L = (
  en: string,
  fr: string,
  de: string,
  hi: string
): Category["name"] => ({ en, fr, de, hi });

export const categories: Category[] = [
  {
    id: "cat-staples-pulses",
    slug: "staples-pulses",
    name: L("Staples & Pulses", "Légumineuses et aliments de base", "Hülsenfrüchte & Grundnahrungsmittel", "दाल और स्टेपल"),
    description: L(
      "Premium quality Indian pulses, dals, lentils, beans and legumes for bulk export, wholesale and private label.",
      "Légumineuses indiennes de qualité supérieure, dals, lentilles et haricots pour l'export en vrac et marque de distributeur.",
      "Hochwertige indische Hülsenfrüchte, Dals, Linsen und Bohnen für Großexport und Eigenmarken.",
      "थोक निर्यात और निजी लेबल के लिए प्रीमियम गुणवत्ता वाली भारतीय दालें और फलियां।"
    ),
    shortDescription: L(
      "Toor, Moong, Masoor, Chana, Rajma & more",
      "Toor, Moong, Masoor, Chana, Rajma et plus",
      "Toor, Moong, Masoor, Chana, Rajma & mehr",
      "तूर, मूंग, मसूर, चना, राजमा और अधिक"
    ),
    image: "/images/categories/staples-pulses.jpg",
    featured: true,
    order: 1,
  },
  {
    id: "cat-spices-masalas",
    slug: "spices-masalas",
    name: L("Spices & Masalas", "Épices et masalas", "Gewürze & Masalas", "मसाले और मसाला"),
    description: L(
      "100% pure, natural, aromatic Indian whole spices, ground spice powders and authentic blended masalas.",
      "Épices indiennes 100% pures et naturelles, poudres d'épices et mélanges de masalas authentiques.",
      "100% reine, natürliche, aromatische indische Gewürze, Gewürzpulver und authentische Masala-Mischungen.",
      "100% शुद्ध, प्राकृतिक और सुगंधित भारतीय साबुत मसाले, पिसे मसाले और प्रामाणिक मसाला मिश्रण।"
    ),
    shortDescription: L(
      "Turmeric, Chili, Coriander, Cumin, Blends & more",
      "Curcuma, piment, coriandre, cumin et mélanges",
      "Kurkuma, Chili, Koriander, Kreuzkümmel & Mischungen",
      "हल्दी, मिर्च, धनिया, जीरा और मसाला मिश्रण"
    ),
    image: "/images/categories/spices-masalas.jpg",
    featured: true,
    order: 2,
  },
  {
    id: "cat-dry-fruits-nuts",
    slug: "dry-fruits-nuts",
    name: L("Dry Fruits & Nuts", "Fruits secs et noix", "Trockenfrüchte & Nüsse", "सूखे मेवे और नट्स"),
    description: L(
      "Carefully handpicked, premium grade almonds, cashew nuts, walnuts, pistachios, dates, figs and raisins.",
      "Amandes, noix de cajou, noix, pistaches, dattes, figues et raisins secs de qualité supérieure.",
      "Sorgfältig handverlesene Mandeln, Cashewnüsse, Walnüsse, Pistazien, Datteln, Feigen und Rosinen.",
      "सावधानीपूर्वक चुने गए प्रीमियम बादाम, काजू, अखरोट, पिस्ता, खजूर, अंजीर और किशमिश।"
    ),
    shortDescription: L(
      "Almonds, Cashews, Walnuts, Figs, Raisins & more",
      "Amandes, cajou, noix, figues, raisins secs et plus",
      "Mandeln, Cashews, Walnüsse, Feigen, Rosinen & mehr",
      "बादाम, काजू, अखरोट, अंजीर, किशमिश और अधिक"
    ),
    image: "/images/categories/dry-fruits-nuts.jpg",
    featured: true,
    order: 3,
  },
  {
    id: "cat-makhana",
    slug: "makhana",
    name: L("Makhana (Fox Nuts)", "Makhana (Graines de lotus)", "Makhana (Fuchs-Nüsse)", "मखाना (फ़ॉक्स नट्स)"),
    description: L(
      "Light, crunchy, nutritious plain and seasoned flavoured makhana (fox nuts) sourced directly from Indian farms.",
      "Makhana (graines de lotus) légères, croquantes et nutritives, nature et aromatisées.",
      "Leichte, knusprige und nährstoffreiche Makhana (Fuchs-Nüsse), naturbelassen und gewürzt.",
      "खेतों से सीधे मंगाई गई हल्की, कुरकुरी और पौष्टिक सादी व स्वादिष्ट मखाना।"
    ),
    shortDescription: L(
      "Plain, Roasted, Peri Peri, Cheese, Mint & more",
      "Nature, grillé, peri peri, fromage, menthe et plus",
      "Natur, geröstet, Peri Peri, Käse, Minze & mehr",
      "सादा, रोस्टेड, पेरी पेरी, चीज़, पुदीना और अधिक"
    ),
    image: "/images/categories/makhana.jpg",
    featured: true,
    order: 4,
  },
  {
    id: "cat-seeds",
    slug: "seeds",
    name: L("Pumpkin & Poppy Seeds", "Graines de courge et pavot", "Kürbis- & Mohnsamen", "कद्दू और खसखस के बीज"),
    description: L(
      "Nutrient-dense raw and roasted pumpkin seeds, plus sortex-cleaned premium white poppy seeds (khas khas).",
      "Graines de courge crues et grillées et graines de pavot blanc de qualité export.",
      "Nährstoffreiche rohe und geröstete Kürbiskerne sowie sortex-gereinigter weißer Mohn.",
      "पोषक तत्वों से भरपूर कच्चे व भुने कद्दू के बीज और सॉर्टेक्स-क्लीन्ड प्रीमियम खसखस।"
    ),
    shortDescription: L(
      "Raw & Roasted Pumpkin Seeds, Sortex Poppy Seeds",
      "Graines de courge et pavot de qualité supérieure",
      "Kürbiskerne & Mohnsamen in Premium-Qualität",
      "कच्चे व भुने कद्दू के बीज और सॉर्टेक्स खसखस"
    ),
    image: "/images/categories/seeds.jpg",
    featured: true,
    order: 5,
  },
  {
    id: "cat-tea-beverages",
    slug: "tea-beverages",
    name: L("Tea & Beverages", "Thés et boissons", "Tee & Getränke", "चाय और पेय"),
    description: L(
      "Aromatic Indian CTC and leaf teas, wellness herbal infusions and instant beverage premixes.",
      "Thés indiens CTC et en feuilles, infusions bien-être et préparations pour boissons instantanées.",
      "Aromatische indische CTC- und Blatt-Tees, Kräutertees und Instant-Getränkepulver.",
      "सुगंधित भारतीय सीटीसी और पत्ती चाय, हर्बल वेलनेस टी और इंस्टेंट पेय प्रीमिक्स।"
    ),
    shortDescription: L(
      "Black Tea, Green Tea, Masala Chai & Instant Premixes",
      "Thé noir, thé vert, masala chai et prémélanges",
      "Schwarzer Tee, Grüner Tee, Masala Chai & Instant-Mischungen",
      "ब्लैक टी, ग्रीन टी, मसाला चाय और इंस्टेंट प्रीमिक्स"
    ),
    image: "/images/categories/tea-beverages.jpg",
    featured: true,
    order: 6,
  },
  {
    id: "cat-rice",
    slug: "rice",
    name: L("Rice (Basmati & Non-Basmati)", "Riz (Basmati et non-Basmati)", "Reis (Basmati & Nicht-Basmati)", "चावल (बासमती और गैर-बासमती)"),
    description: L(
      "Finest quality 1121 Sella, 1509, Pusa Basmati and Non-Basmati rice varieties (IR 64, Sona Masoori, Swarna, Ponni).",
      "Variétés de riz Basmati (1121, 1509, Pusa) et non-Basmati (IR 64, Sona Masoori, Swarna, Ponni) de qualité export.",
      "Feinste Basmati-Reissorten (1121, 1509, Pusa) und Nicht-Basmati-Sorten (IR 64, Sona Masoori, Swarna, Ponni).",
      "उत्कृष्ट 1121 सेला, 1509, पूसा बासमती और गैर-बासमती चावल की किस्में (IR 64, सोना मसूरी, स्वर्णा, पोन्नी)।"
    ),
    shortDescription: L(
      "1121 Sella, 1509, Pusa, IR 64, Sona Masoori & more",
      "1121 Sella, 1509, Pusa, IR 64, Sona Masoori et plus",
      "1121 Sella, 1509, Pusa, IR 64, Sona Masoori & mehr",
      "1121 सेला, 1509, पूसा, IR 64, सोना मसूरी और अधिक"
    ),
    image: "/images/categories/rice.jpg",
    featured: true,
    order: 7,
  },
  {
    id: "cat-handicraft-products",
    slug: "handicraft-products",
    name: L("Handicraft Goods", "Produits artisanaux", "Kunsthandwerk-Waren", "हस्तशिल्प उत्पाद"),
    description: L(
      "Authentic handmade crafts showcasing India's rich cultural heritage: wooden, marble, metal, jute, textile and stone crafts.",
      "Artisanat authentique fait main représentant le patrimoine indien : bois, marbre, métal, jute et pierre.",
      "Authentisches Kunsthandwerk aus Holz, Marmor, Metall, Jute, Textil und Stein.",
      "भारत की समृद्ध सांस्कृतिक विरासत को दर्शाने वाले प्रामाणिक हस्तशिल्प: लकड़ी, संगमरमर, धातु, जूट और कपड़ा।"
    ),
    shortDescription: L(
      "Wooden, Marble, Metal, Jute, Textile & Stone Crafts",
      "Bois, marbre, métal, jute, textile et pierre",
      "Holz-, Marmor-, Metall-, Jute- und Steinarbeiten",
      "लकड़ी, संगमरमर, धातु, जूट, कपड़ा और पत्थर शिल्प"
    ),
    image: "/images/categories/handicraft-products.jpg",
    featured: true,
    order: 8,
  },
  {
    id: "cat-antique-products",
    slug: "antique-products",
    name: L("Antique Products", "Produits anciens", "Antiquitäten & Heritage", "प्राचीन विरासत उत्पाद"),
    description: L(
      "Exquisite antique and vintage collection: handcrafted furniture, brass & bronze statues, vintage clocks, vessels and chests.",
      "Collection d'antiquités et objets vintage : meubles artisanaux, statues en laiton et bronze, horloges anciennes et coffres.",
      "Exquisite Antiquitäten-Kollektion: Möbel, Messing- & Bronzestatuen, Uhren, Gefäße und Truhen.",
      "उत्कृष्ट प्राचीन और विंटेज संग्रह: फर्नीचर, पीतल व कांस्य की मूर्तियां, घड़ियां, बर्तन और संदूक।"
    ),
    shortDescription: L(
      "Furniture, Statues, Clocks, Vessels, Chests & more",
      "Meubles, statues, horloges, récipients, coffres et plus",
      "Möbel, Statuen, Uhren, Gefäße, Truhen & mehr",
      "फर्नीचर, मूर्तियां, घड़ियां, बर्तन, संदूक और अधिक"
    ),
    image: "/images/categories/antique-products.jpg",
    featured: true,
    order: 9,
  },
  {
    id: "cat-incense-sticks",
    slug: "incense-sticks",
    name: L("Incense Sticks", "Bâtons d'encens", "Räucherstäbchen", "अगरबत्ती और धूप"),
    description: L(
      "Traditional Indian agarbatti crafted with pure herbs, natural essential oils, resins and soothing floral extracts.",
      "Bâtons d'encens traditionnels indiens élaborés avec des herbes pures, huiles essentielles et résines.",
      "Traditionelle indische Räucherstäbchen mit Kräutern, ätherischen Ölen und Harzen.",
      "शुद्ध जड़ी-बूटियों, आवश्यक तेलों और प्राकृतिक सुगंधों से निर्मित पारंपरिक भारतीय अगरबत्ती।"
    ),
    shortDescription: L(
      "Sandalwood, Jasmine, Lavender, Rose, Mogra, Nag Champa",
      "Santal, jasmin, lavande, rose, mogra, nag champa",
      "Sandelholz, Jasmin, Lavendel, Rose, Mogra, Nag Champa",
      "चंदन, चमेली, लैवेंडर, गुलाब, मोगरा, नाग चंपा"
    ),
    image: "/images/categories/incense-sticks.jpg",
    featured: true,
    order: 10,
  },
  {
    id: "cat-paper-products",
    slug: "paper-products",
    name: L("Paper Products & Packaging", "Produits en papier et emballages", "Papierprodukte & Verpackung", "कागज़ के उत्पाद और पैकेजिंग"),
    description: L(
      "Eco-friendly, sustainable, food-grade paper cups, bowls, plates, lids, bags, food containers, straws and napkins.",
      "Gobelets, bols, assiettes, couvercles, sacs et emballages alimentaires en papier écologiques et durables.",
      "Umweltfreundliche, lebensmittelechte Papierbecher, Schalen, Teller, Deckel, Tüten und Behälter.",
      "पर्यावरण-अनुकूल और खाद्य-ग्रेड पेपर कप, कटोरे, प्लेटें, ढक्कन, बैग और खाद्य कंटेनर।"
    ),
    shortDescription: L(
      "Paper Cups, Bowls, Plates, Lids, Bags & Food Containers",
      "Gobelets, bols, assiettes, sacs et boîtes repas en papier",
      "Papierbecher, Schalen, Teller, Tüten & Behälter",
      "पेपर कप, कटोरे, प्लेटें, बैग और खाद्य कंटेनर"
    ),
    image: "/images/categories/paper-products.jpg",
    featured: true,
    order: 11,
  },
  {
    id: "cat-diwali-items",
    slug: "diwali-items",
    name: L("Festive & Diwali Collection", "Collection festive et Diwali", "Fest- & Diwali-Kollektion", "उत्सव और दीवाली संग्रह"),
    description: L(
      "Traditional handmade decorative diyas, clay hatris, terracotta lanterns, thali sets and pooja items for global festive exports.",
      "Objets décoratifs traditionnels pour Diwali, diyas, lanternes en terre cuite et sets de cérémonie.",
      "Traditionelle handgefertigte Dekorations- und Festartikel für weltweiten Export.",
      "वैश्विक निर्यात के लिए पारंपरिक हस्तनिर्मित दीये, टेराकोटा लालटेन, थाली सेट और पूजा सामग्री।"
    ),
    shortDescription: L(
      "Diyas, Clay Lanterns, Hatri & Pooja Sets",
      "Diyas, lanternes en terre cuite et sets de prière",
      "Diyas, Tonlaternen & Pooja-Sets",
      "दीये, मिट्टी के लालटेन, हटरी और पूजा सेट"
    ),
    image: "/images/categories/diwali-items.jpg",
    featured: false,
    order: 12,
  },
  {
    id: "cat-specialty-products",
    slug: "specialty-products",
    name: L("Specialty Grocery & Foods", "Épicerie et spécialités alimentaires", "Spezialitäten-Lebensmittel", "विशेष खाद्य उत्पाद"),
    description: L(
      "Specialty Indian foods including Food Factory Rusk, pure Jaggery powder, Amla murabba & candies, and traditional syrups.",
      "Spécialités alimentaires indiennes comprenant biscottes, sucre de canne jaggery, confiseries amla et sirops.",
      "Indische Spezialitäten wie Rusk-Zwieback, Jaggery-Rohrzucker, Amla-Süßigkeiten und Sirupe.",
      "विशेष भारतीय खाद्य उत्पाद जिनमें रस्क, गुड़ पाउडर, आंवला मुरब्बा व कैंडी और पारंपरिक सिरप शामिल हैं।"
    ),
    shortDescription: L(
      "Rusk, Jaggery Powder, Amla Candy, Syrups & Atta",
      "Rusk, sucre jaggery, bonbons amla, sirops et atta",
      "Rusk, Jaggery, Amla-Süßwaren, Sirupe & Atta",
      "रस्क, गुड़ पाउडर, आंवला कैंडी, सिरप और आटा"
    ),
    image: "/images/categories/food-factory.jpg",
    featured: false,
    order: 13,
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getRootCategories() {
  return categories.filter((c) => !c.parentSlug).sort((a, b) => a.order - b.order);
}

export function getSubcategories(parentSlug: string) {
  return categories.filter((c) => c.parentSlug === parentSlug).sort((a, b) => a.order - b.order);
}

export function getFeaturedCategories() {
  return categories.filter((c) => c.featured).sort((a, b) => a.order - b.order);
}
