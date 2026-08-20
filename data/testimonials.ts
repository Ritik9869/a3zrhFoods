import type { Testimonial } from "@/types";

const L = (en: string, fr: string, de: string, hi: string) => ({ en, fr, de, hi });

/** DEMO testimonials — replace with real client quotes when available */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote: L(
      "Clear product catalogue and responsive enquiry process. [DEMO]",
      "Catalogue clair et processus de demande réactif. [DÉMO]",
      "Klares Produktkatalog und schneller Anfrageprozess. [DEMO]",
      "स्पष्ट कैटलॉग और त्वरित पूछताछ प्रक्रिया। [डेमो]"
    ),
    name: "International Buyer",
    company: "[DEMO Company]",
    role: L("Procurement Manager", "Responsable achats", "Einkaufsleiter", "खरीद प्रबंधक"),
    demo: true,
  },
  {
    id: "t2",
    quote: L(
      "Professional B2B experience with easy multilingual navigation. [DEMO]",
      "Expérience B2B professionnelle et navigation multilingue. [DÉMO]",
      "Professionelles B2B-Erlebnis mit Mehrsprachigkeit. [DEMO]",
      "बहुभाषी नेविगेशन के साथ पेशेवर B2B अनुभव। [डेमो]"
    ),
    name: "Distribution Partner",
    company: "[DEMO Company]",
    role: L("Import Director", "Directeur import", "Importleiter", "आयात निदेशक"),
    demo: true,
  },
  {
    id: "t3",
    quote: L(
      "Straightforward quote requests for festive and food product lines. [DEMO]",
      "Demandes de devis simples pour produits festifs et alimentaires. [DÉMO]",
      "Einfache Angebotsanfragen für Fest- und Lebensmittel. [DEMO]",
      "त्योहारी और खाद्य लाइनों के लिए सीधी कोटेशन अनुरोध। [डेमो]"
    ),
    name: "Retail Buyer",
    company: "[DEMO Company]",
    role: L("Category Manager", "Chef de catégorie", "Kategoriemanager", "श्रेणी प्रबंधक"),
    demo: true,
  },
];
