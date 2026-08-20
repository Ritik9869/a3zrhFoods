import { Container, SectionHeading } from "@/components/common/Container";
import { whyA3zhProcessSteps } from "../../../data/why-a3zh-content";
import { getTranslations } from "next-intl/server";
import { t as translate } from "@/lib/utils";
import type { Locale } from "@/types";

export async function WhyProcessTimeline({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "whyA3zh" });

  return (
    <section className="section-padding bg-surface">
      <Container>
        <SectionHeading
          eyebrow={t("processEyebrow")}
          title={t("processTitle")}
          subtitle={t("processSub")}
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {whyA3zhProcessSteps.map((step) => (
            <article
              key={step.num}
              className="relative rounded-2xl border border-border bg-[rgb(var(--color-cream))] p-6 md:p-7"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {step.num}
              </span>
              <h3 className="mt-4 text-lg font-bold text-primary">
                {translate(step.title, locale)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {translate(step.description, locale)}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
