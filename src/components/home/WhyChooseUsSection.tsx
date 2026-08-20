import { Container, SectionHeading } from "@/components/common/Container";
import { whyChooseUs } from "../../../data/company";
import { getTranslations } from "next-intl/server";
import { t as translate } from "@/lib/utils";
import type { Locale } from "@/types";

export async function WhyChooseUsSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home" });

  return (
    <section className="section-padding bg-surface">
      <Container>
        <SectionHeading
          eyebrow={t("whyEyebrow")}
          title={t("whyTitle")}
          subtitle={t("whySub")}
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.slice(0, 4).map((item, i) => (
            <article key={item.id} className="card-premium p-7">
              <span className="text-2xl font-extrabold text-secondary/40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-bold text-primary">
                {translate(item.title, locale)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {translate(item.description, locale)}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
