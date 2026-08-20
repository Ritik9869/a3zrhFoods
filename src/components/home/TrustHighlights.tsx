import { Container } from "@/components/common/Container";
import { TrustBadge } from "@/components/common/TrustBadge";
import { whyChooseUs } from "../../../data/company";
import { getTranslations } from "next-intl/server";
import { t as translate } from "@/lib/utils";
import type { Locale } from "@/types";

/** Trust highlights from existing company data — not fabricated certifications */
export async function TrustHighlights({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home" });
  const items = whyChooseUs.slice(0, 4);

  return (
    <section className="section-padding-sm bg-[rgb(var(--color-cream))]">
      <Container>
        <p className="mb-8 text-center eyebrow-serif text-primary/60">{t("trustHighlightsEyebrow")}</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <TrustBadge
              key={item.id}
              label={translate(item.title, locale)}
              description={translate(item.description, locale)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
