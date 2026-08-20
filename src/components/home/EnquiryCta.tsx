"use client";

import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { useEnquiry } from "@/context/EnquiryContext";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export function EnquiryCta() {
  const t = useTranslations("home");
  const tNav = useTranslations("nav");
  const { openGeneral } = useEnquiry();

  return (
    <section className="relative overflow-hidden bg-hero-gradient text-white">
      <div className="trade-grid absolute inset-0 opacity-50" aria-hidden />
      <Container className="relative section-padding-sm text-center">
        <p className="eyebrow text-gold">{t("ctaEyebrow")}</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight md:text-4xl">
          {t("enquiryCta")}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">{t("enquiryCtaSub")}</p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button size="lg" variant="inverse" onClick={openGeneral} className="rounded-lg px-8">
            {tNav("sendEnquiry")}
          </Button>
          <Link
            href="/products/branded-products"
            className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
          >
            {t("exploreAllBrands")}
            <span aria-hidden>→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
