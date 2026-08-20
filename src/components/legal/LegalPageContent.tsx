import { Container } from "@/components/common/Container";
import { PageHero } from "@/components/common/PageHero";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import type { AppLocale } from "@/i18n/config";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: AppLocale }>;
  titleKey: "privacyTitle" | "termsTitle" | "returnsTitle";
};

export async function LegalPageContent({ params, titleKey }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "legal" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  return (
    <>
      <PageHero title={t(titleKey)} align="center" />

      <Container className="section-padding">
        <Breadcrumbs items={[{ label: tCommon("breadcrumbHome"), href: "/" }, { label: t(titleKey) }]} />
        <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          {t("placeholderNotice")}
        </p>
        <div className="prose prose-slate mt-8 max-w-3xl text-muted">
          <p>
            This page will contain the full {t(titleKey).toLowerCase()} for {process.env.NEXT_PUBLIC_SITE_URL || "A3ZRH"}.
            Please replace this placeholder with legally reviewed content before going live.
          </p>
          <h2>1. Introduction</h2>
          <p>
            This policy outlines how we collect, use, and protect information related to B2B enquiries
            submitted through our website catalogue.
          </p>
          <h2>2. Information We Collect</h2>
          <p>
            When you submit an enquiry, we may collect your name, email, phone number, country,
            product interest, and requirement details.
          </p>
          <h2>3. How We Use Information</h2>
          <p>
            We use enquiry information to respond to your business requests, prepare quotations, and
            improve our B2B export services.
          </p>
          <h2>4. Contact</h2>
          <p>
            For questions about this policy, please use the contact form on our website.
          </p>
        </div>
      </Container>
    </>
  );
}
