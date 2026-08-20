/** Standard B2B export languages — UI fully translated; product data falls back to English where needed. */
export const locales = [
  "en", // English — global
  "es", // Spanish — Spain, Latin America
  "fr", // French — Europe, Africa
  "de", // German — Europe
  "pt", // Portuguese — Brazil, Portugal
  "ar", // Arabic — Middle East, North Africa
  "zh", // Chinese — China
  "ja", // Japanese — Japan
  "ko", // Korean — Korea
  "hi", // Hindi — India
  "ru", // Russian — Russia, CIS
  "it", // Italian — Italy
  "nl", // Dutch — Netherlands, Belgium
  "tr", // Turkish — Turkey
  "id", // Indonesian — Indonesia
  "vi", // Vietnamese — Vietnam
  "th", // Thai — Thailand
  "pl", // Polish — Poland
  "bn", // Bengali — Bangladesh
  "ms", // Malay — Malaysia, Singapore
  "fa", // Persian — Iran
  "he", // Hebrew — Israel
  "uk", // Ukrainian — Ukraine
  "ta", // Tamil — India, Sri Lanka
  "ur", // Urdu — Pakistan
] as const;

export type AppLocale = (typeof locales)[number];
export const defaultLocale: AppLocale = "en";

/** Right-to-left locales */
export const rtlLocales: AppLocale[] = ["ar", "fa", "he", "ur"];

export const localeNames: Record<AppLocale, string> = {
  en: "English",
  es: "Español",
  fr: "Français",
  de: "Deutsch",
  pt: "Português",
  ar: "العربية",
  zh: "中文",
  ja: "日本語",
  ko: "한국어",
  hi: "हिन्दी",
  ru: "Русский",
  it: "Italiano",
  nl: "Nederlands",
  tr: "Türkçe",
  id: "Bahasa Indonesia",
  vi: "Tiếng Việt",
  th: "ไทย",
  pl: "Polski",
  bn: "বাংলা",
  ms: "Bahasa Melayu",
  fa: "فارسی",
  he: "עברית",
  uk: "Українська",
  ta: "தமிழ்",
  ur: "اردو",
};

export const localeGroups: { label: string; locales: AppLocale[] }[] = [
  {
    label: "Global",
    locales: ["en", "es", "fr", "de", "pt", "nl", "it", "pl", "ru", "uk", "tr"],
  },
  {
    label: "Asia & Pacific",
    locales: ["zh", "ja", "ko", "hi", "bn", "ta", "th", "vi", "id", "ms", "ur"],
  },
  {
    label: "Middle East",
    locales: ["ar", "fa", "he"],
  },
];
