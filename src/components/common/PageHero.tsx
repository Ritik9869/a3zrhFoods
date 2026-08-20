import { Container } from "@/components/common/Container";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image?: string;
  imageAlt?: string;
  align?: "left" | "center";
  /** @default true — matches home page navy hero */
  dark?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  image,
  imageAlt,
  align = "left",
  dark = true,
  className,
  children,
}: Props) {
  return (
    <section
      className={cn(
        "overflow-hidden border-b border-border",
        dark ? "hero-dark-shell" : "bg-[rgb(var(--color-cream))] text-[rgb(var(--color-text))]",
        className
      )}
    >
      {dark ? (
        <>
          <div className="trade-grid absolute inset-0" aria-hidden />
          <div
            className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange/15 blur-3xl"
            aria-hidden
          />
        </>
      ) : null}

      <Container className="relative section-padding-sm">
        <div
          className={cn(
            "grid items-center gap-10 lg:gap-16",
            image ? "lg:grid-cols-2" : "max-w-4xl",
            align === "center" && !image && "mx-auto text-center"
          )}
        >
          <div className={cn("page-enter", align === "center" && !image && "mx-auto")}>
            {eyebrow ? (
              <p className={cn("eyebrow-serif mb-5", dark ? "text-orange" : "text-orange/90")}>
                {eyebrow}
              </p>
            ) : null}
            <h1
              className={cn(
                "heading-editorial text-4xl leading-[1.1] md:text-5xl lg:text-6xl",
                dark ? "text-white" : "text-primary"
              )}
            >
              {title}
            </h1>
            {subtitle ? (
              <p
                className={cn(
                  "mt-6 max-w-xl text-lg leading-relaxed md:text-xl",
                  dark ? "text-white/85" : "text-muted",
                  align === "center" && !image && "mx-auto"
                )}
              >
                {subtitle}
              </p>
            ) : null}
            {(primaryCta || secondaryCta) && (
              <div
                className={cn(
                  "mt-8 flex flex-wrap gap-4",
                  align === "center" && !image && "justify-center"
                )}
              >
                {primaryCta ? (
                  <Link
                    href={primaryCta.href}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-lg px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5",
                      dark
                        ? "bg-accent text-white hover:bg-accent/90"
                        : "bg-primary text-white hover:bg-primary-dark"
                    )}
                  >
                    {primaryCta.label}
                  </Link>
                ) : null}
                {secondaryCta ? (
                  <Link
                    href={secondaryCta.href}
                    className={cn(
                      "group inline-flex items-center gap-2 rounded-lg border px-7 py-3.5 text-sm font-semibold transition-all duration-300",
                      dark
                        ? "border-white/30 text-white hover:border-white hover:bg-white/10"
                        : "border-border text-primary hover:border-primary/30"
                    )}
                  >
                    {secondaryCta.label}
                    <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                      →
                    </span>
                  </Link>
                ) : null}
              </div>
            )}
            {children}
          </div>
          {image ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 shadow-floating lg:aspect-[5/4]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt={imageAlt || title}
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
