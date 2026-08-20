import { ContactHero } from "@/components/contact/ContactHero";
import { ContactInfoPanel } from "@/components/contact/ContactInfoPanel";
import { ContactInquiryForm } from "@/components/contact/ContactInquiryForm";
import { Container } from "@/components/common/Container";
import type { AppLocale } from "@/i18n/config";
import { getTranslations, setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({ params }: { params: Promise<{ locale: AppLocale }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: t("title"), description: t("metaDescription") };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "contact" });

  return (
    <div className="page-enter">
      <ContactHero />

      <section className="section-muted">
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="grid gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-8 lg:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-secondary">
                  {t("formEyebrow")}
                </p>
                <h2 className="heading-editorial mt-2 text-2xl text-primary sm:text-3xl">{t("formTitle")}</h2>
                <p className="mt-2 text-sm text-muted">
                  {t("formRequiredNote")}{" "}
                  <span className="font-medium text-secondary">*</span> {t("formRequiredSuffix")}
                </p>
                <ContactInquiryForm />
              </div>
            </div>

            <div className="lg:col-span-2">
              <ContactInfoPanel locale={locale} />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
