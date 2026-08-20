import { Container } from "@/components/common/Container";
import { getTranslations } from "next-intl/server";

export async function ContactHero() {
  const t = await getTranslations("contact");

  return (
    <section className="hero-dark-shell border-b border-border">
      <div className="trade-grid absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-orange/15 blur-3xl"
        aria-hidden
      />
      <Container className="relative py-20 text-center sm:py-24 lg:py-28">
        <p className="eyebrow-serif text-gold">{t("eyebrow")}</p>
        <h1 className="heading-editorial mx-auto mt-4 max-w-4xl text-4xl leading-tight text-white sm:text-5xl lg:text-6xl">
          {t("heroTitle")}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          {t("heroSubtitle")}
        </p>
      </Container>
    </section>
  );
}
