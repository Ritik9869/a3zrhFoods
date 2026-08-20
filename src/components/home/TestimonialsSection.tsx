import { Container, SectionHeading } from "@/components/common/Container";
import { testimonials } from "../../../data/testimonials";
import { getTranslations } from "next-intl/server";
import { t as translate } from "@/lib/utils";
import type { Locale } from "@/types";

export async function TestimonialsSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "home" });
  const tCommon = await getTranslations({ locale, namespace: "common" });

  return (
    <section className="section-padding section-cream">
      <Container>
        <SectionHeading title={t("testimonials")} subtitle={t("demoNotice")} />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <blockquote key={item.id} className="card-premium flex h-full flex-col p-7">
              <svg
                viewBox="0 0 24 24"
                className="h-8 w-8 text-secondary/30"
                fill="currentColor"
                aria-hidden
              >
                <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
              </svg>
              <p className="mt-4 flex-1 text-base leading-relaxed text-muted">
                &ldquo;{translate(item.quote, locale)}&rdquo;
              </p>
              <footer className="mt-6 border-t border-border pt-5">
                <p className="font-semibold text-primary">{item.name}</p>
                <p className="mt-1 text-sm text-muted">
                  {translate(item.role, locale)}, {item.company}
                  {item.demo ? ` (${tCommon("demo")})` : ""}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </section>
  );
}
