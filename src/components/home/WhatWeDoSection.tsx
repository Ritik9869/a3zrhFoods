import { Container, SectionHeading } from "@/components/common/Container";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export async function WhatWeDoSection() {
  const t = await getTranslations("home");

  const items = [
    { title: t("whatWeDo1Title"), desc: t("whatWeDo1Desc") },
    { title: t("whatWeDo2Title"), desc: t("whatWeDo2Desc") },
    { title: t("whatWeDo3Title"), desc: t("whatWeDo3Desc") },
    { title: t("whatWeDo4Title"), desc: t("whatWeDo4Desc") },
  ];

  return (
    <section className="section-padding bg-surface">
      <Container>
        <SectionHeading
          eyebrow={t("whatWeDoEyebrow")}
          title={t("whatWeDoTitle")}
          subtitle={t("whatWeDoSub")}
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <ScrollReveal key={item.title} delay={i * 80}>
              <div className="card-premium h-full p-6">
                <span className="text-sm font-bold text-orange">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-bold text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link href="/why-a3zh" className="link-arrow text-primary">
            {t("whatWeDoCta")}
          </Link>
        </div>
      </Container>
    </section>
  );
}
