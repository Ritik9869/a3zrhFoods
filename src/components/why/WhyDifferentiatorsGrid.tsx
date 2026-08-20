import { Container, SectionHeading } from "@/components/common/Container";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { whyA3zhDifferentiators } from "../../../data/why-a3zh-content";
import { getTranslations } from "next-intl/server";
import { t as translate } from "@/lib/utils";
import type { Locale } from "@/types";

export async function WhyDifferentiatorsGrid({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "whyA3zh" });

  return (
    <section className="section-padding bg-surface">
      <Container>
        <SectionHeading
          eyebrow={t("advantagesEyebrow")}
          title={t("advantagesTitle")}
          subtitle={t("advantagesSub")}
        />
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {whyA3zhDifferentiators.map((item, i) => (
            <ScrollReveal key={item.id} delay={i * 50}>
              <article className="group">
                <span className="text-4xl font-extrabold tabular-nums text-orange/90 md:text-5xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-xl font-bold text-primary md:text-2xl">
                  {translate(item.title, locale)}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">
                  {translate(item.description, locale)}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
