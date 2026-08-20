import { Container } from "@/components/common/Container";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export async function WhyA3zhHero() {
  const t = await getTranslations("whyA3zh");

  return (
    <section className="hero-dark-shell border-b border-border">
      <div className="trade-grid absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange/15 blur-3xl"
        aria-hidden
      />
      <Container className="relative section-padding-sm pb-16 pt-20 text-center md:pt-24">
        <p className="eyebrow-serif text-gold">{t("eyebrow")}</p>
        <h1 className="heading-editorial mx-auto mt-6 max-w-4xl text-4xl leading-[1.08] text-white md:text-5xl lg:text-[3.5rem]">
          {t("heroTitle")}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 md:text-xl">
          {t("heroSubtitle")}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex rounded-lg bg-accent px-8 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-accent/90"
          >
            {t("primaryCta")}
          </Link>
          <Link
            href="/products/branded-products"
            className="inline-flex rounded-lg border border-white/30 bg-white/5 px-8 py-3.5 text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/10"
          >
            {t("secondaryCta")}
          </Link>
        </div>
      </Container>
    </section>
  );
}
