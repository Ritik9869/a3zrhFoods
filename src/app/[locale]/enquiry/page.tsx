import { EnquiryListClient } from "@/components/branded/EnquiryListClient";
import type { AppLocale } from "@/i18n/config";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: AppLocale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "brandedProducts" });
  return { title: t("enquiryListTitle"), description: t("enquiryListSub") };
}

export default async function EnquiryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <EnquiryListClient />;
}
