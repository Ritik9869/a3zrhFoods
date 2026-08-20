import { LegalPageContent } from "@/components/legal/LegalPageContent";
import type { AppLocale } from "@/i18n/config";
import { getTranslations } from "next-intl/server";

type Props = { params: Promise<{ locale: AppLocale }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "legal" });
  return { title: t("returnsTitle") };
}

export default function ReturnRefundPolicyPage({ params }: Props) {
  return <LegalPageContent params={params} titleKey="returnsTitle" />;
}
