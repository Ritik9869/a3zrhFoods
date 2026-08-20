import { Container, SectionHeading } from "@/components/common/Container";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export async function ProcessSection() {
  const t = await getTranslations("home");

  const steps = [
    { num: "01", title: t("processStep1Title"), desc: t("processStep1Desc") },
    { num: "02", title: t("processStep2Title"), desc: t("processStep2Desc") },
    { num: "03", title: t("processStep3Title"), desc: t("processStep3Desc") },
    { num: "04", title: t("processStep4Title"), desc: t("processStep4Desc") },
  ];

  return (
    <section className="section-padding section-cream">
      <Container>
        <SectionHeading
          eyebrow={t("processEyebrow")}
          title={t("processTitle")}
          subtitle={t("processSub")}
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <article key={step.num} className="card-premium group relative p-6 md:p-7">
              {i < steps.length - 1 ? (
                <span
                  className="absolute -right-3 top-1/2 hidden h-px w-6 bg-border lg:block"
                  aria-hidden
                />
              ) : null}
              <span className="text-3xl font-extrabold text-secondary/30">{step.num}</span>
              <h3 className="mt-3 text-lg font-bold text-primary">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.desc}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/products/branded-products" className="link-arrow text-base">
            Explore our catalogue
            <span aria-hidden>→</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
