import { Container, SectionHeading } from "@/components/common/Container";
import { Link } from "@/i18n/navigation";
import { harvestProducts } from "../../../data/harvest-calendar";
import { getTranslations } from "next-intl/server";

export async function HarvestPreviewSection() {
  const t = await getTranslations("home");
  const preview = harvestProducts.slice(0, 4);

  return (
    <section className="section-padding bg-surface">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <SectionHeading
            align="left"
            eyebrow={t("harvestEyebrow")}
            title={t("harvestTitle")}
            subtitle={t("harvestSub")}
          />
          <div className="space-y-3">
            {preview.map((product) => (
              <div
                key={product.id}
                className="flex items-center justify-between rounded-xl border border-border bg-[rgb(var(--color-cream))] px-5 py-4"
              >
                <span className="font-semibold text-primary">{product.name}</span>
                <span className="text-xs font-bold uppercase tracking-wider text-orange">
                  {t("harvestViewCalendar")}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-10 text-center lg:text-left">
          <Link href="/harvest-calendar" className="link-arrow text-primary">
            {t("harvestCta")} →
          </Link>
        </div>
      </Container>
    </section>
  );
}
