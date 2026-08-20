import { Container } from "@/components/common/Container";
import { locales } from "@/i18n/config";
import { getTranslations } from "next-intl/server";

export async function StatsSection() {
  const t = await getTranslations("home");

  const localeCount = locales.length;

  const stats = [
    { value: "4000+", label: t("statBrands") },
    { value: "500+", label: t("statCategories") },
    { value: `${localeCount}`, label: t("statLanguages") },
    { value: "B2B", label: t("statEnquiry") },
  ];

  return (
    <section className="border-b border-border bg-surface">
      <Container className="py-10 md:py-14">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center md:text-left">
              <p className="text-3xl font-extrabold tracking-tight text-primary md:text-4xl lg:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-muted md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
