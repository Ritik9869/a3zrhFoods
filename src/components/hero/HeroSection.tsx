"use client";

import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { useEnquiry } from "@/context/EnquiryContext";
import { Link } from "@/i18n/navigation";
import { companyInfo } from "../../../data/company";
import { useTranslations } from "next-intl";

export function HeroSection() {
  const t = useTranslations("hero");
  const { openQuick } = useEnquiry();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-dark text-white">
      <div
        className="absolute inset-0 opacity-10"
        aria-hidden
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <Container className="relative section-padding">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-white/70">
            {companyInfo.name}
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-white/85 md:text-xl">
            {t("subtitle")}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/products">
              <Button variant="secondary" size="lg" className="min-w-[12rem]">
                {t("exploreProducts")}
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="min-w-[12rem] border-white/30 bg-white/10 text-white hover:bg-white/20"
              onClick={openQuick}
            >
              {t("sendEnquiry")}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
