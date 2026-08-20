import { getRequestConfig } from "next-intl/server";
import { deepMerge } from "../lib/deepMerge";
import { locales } from "./config";

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;
  if (!locale || !locales.includes(locale as (typeof locales)[number])) {
    locale = "en";
  }

  const enMessages = (await import("../../locales/en.json")).default;

  if (locale === "en") {
    return { locale, messages: enMessages };
  }

  const localeMessages = (await import(`../../locales/${locale}.json`)).default;

  return {
    locale,
    messages: deepMerge(enMessages, localeMessages),
  };
});
