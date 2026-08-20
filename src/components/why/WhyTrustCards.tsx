import { Container, SectionHeading } from "@/components/common/Container";
import { whyA3zhTrustCards } from "../../../data/why-a3zh-content";
import { getTranslations } from "next-intl/server";
import { t as translate } from "@/lib/utils";
import type { Locale } from "@/types";

export async function WhyTrustCards({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "whyA3zh" });

  return (
    <section className="section-padding section-muted">
      <Container>
        <SectionHeading
          eyebrow={t("trustEyebrow")}
          title={t("trustTitle")}
          subtitle={t("trustSub")}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyA3zhTrustCards.map((card) => (
            <div
              key={card.id}
              className="rounded-2xl border border-border bg-surface p-6 shadow-subtle transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-orange/10 text-xs font-extrabold text-orange">
                {card.abbr}
              </span>
              <h3 className="mt-4 text-base font-bold text-primary">
                {translate(card.title, locale)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {translate(card.description, locale)}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
