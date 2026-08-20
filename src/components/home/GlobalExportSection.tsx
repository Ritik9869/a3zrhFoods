"use client";

import { Container } from "@/components/common/Container";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export function GlobalExportSection() {
  const t = useTranslations("home");

  return (
    <section className="section-padding section-muted overflow-hidden">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow">{t("globalEyebrow")}</p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-primary md:text-4xl">
              {t("globalTitle")}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
              {t("globalSub")}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-lg bg-primary px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary-dark"
              >
                {t("globalCta")}
                <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                  →
                </span>
              </Link>
              <Link href="/why-a3zh" className="link-arrow rounded-lg px-2 py-3.5 text-sm">
                {t("whyChoose")}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="card-premium overflow-hidden p-8 md:p-10">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: t("statBrands"), value: "4000+" },
                  { label: t("statCategories"), value: "500+" },
                  { label: "Languages", value: "25" },
                  { label: "Enquiry", value: "Bulk" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-border/60 bg-[rgb(var(--color-cream))] p-5 text-center"
                  >
                    <p className="text-2xl font-extrabold text-primary">{item.value}</p>
                    <p className="mt-1 text-xs font-medium uppercase tracking-wide text-muted">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-center text-sm text-muted">
                Professional sourcing for international buyers
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
