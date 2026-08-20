"use client";

import { Container } from "@/components/common/Container";
import { t } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types";
import type { Locale } from "@/types";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";

type Props = {
  testimonials: Testimonial[];
  locale: Locale;
};

export function TestimonialCarousel({ testimonials, locale }: Props) {
  const tCommon = useTranslations("common");
  const tHome = useTranslations("home");
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const count = testimonials.length;

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex((next + count) % count);
    },
    [count]
  );

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = setInterval(() => goTo(index + 1), 6000);
    return () => clearInterval(timer);
  }, [index, paused, count, goTo]);

  if (count === 0) return null;

  const current = testimonials[index];

  return (
    <section
      className="section-padding bg-surface"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label={tHome("testimonials")}
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-semibold md:text-3xl">
            {tHome("testimonials")}
          </h2>
          <p className="mt-2 text-sm text-muted">{tHome("demoNotice")}</p>

          <blockquote className="mt-10 animate-fade-up">
            <p className="text-lg leading-relaxed text-[rgb(var(--color-text))] md:text-xl">
              &ldquo;{t(current.quote, locale)}&rdquo;
            </p>
            <footer className="mt-6">
              <cite className="not-italic">
                <span className="font-semibold">{current.name}</span>
                {current.company ? (
                  <span className="text-muted"> — {current.company}</span>
                ) : null}
              </cite>
              <p className="mt-1 text-sm text-muted">{t(current.role, locale)}</p>
              {current.demo ? (
                <span className="mt-2 inline-block rounded-full bg-secondary/10 px-2 py-0.5 text-xs font-medium text-secondary">
                  {tCommon("demo")}
                </span>
              ) : null}
            </footer>
          </blockquote>

          {count > 1 ? (
            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                className="rounded-full border border-border p-2 text-muted transition-colors hover:border-primary hover:text-primary"
                aria-label="Previous testimonial"
              >
                ‹
              </button>
              <div className="flex gap-2" role="tablist" aria-label="Testimonial slides">
                {testimonials.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Testimonial ${i + 1}`}
                    onClick={() => goTo(i)}
                    className={cn(
                      "h-2.5 w-2.5 rounded-full transition-colors",
                      i === index ? "bg-primary" : "bg-border hover:bg-muted"
                    )}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                className="rounded-full border border-border p-2 text-muted transition-colors hover:border-primary hover:text-primary"
                aria-label="Next testimonial"
              >
                ›
              </button>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
