import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  onPrimaryClick?: () => void;
  dark?: boolean;
  className?: string;
};

export function CTASection({
  eyebrow,
  title,
  subtitle,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  onPrimaryClick,
  dark = true,
  className,
}: Props) {
  return (
    <section
      className={cn(
        "section-padding",
        dark ? "bg-primary text-white" : "section-cream",
        className
      )}
    >
      <Container className="text-center">
        {eyebrow ? (
          <p className={cn("eyebrow mb-4", dark ? "text-gold" : "text-secondary")}>
            {eyebrow}
          </p>
        ) : null}
        <h2
          className={cn(
            "heading-editorial mx-auto max-w-3xl text-3xl md:text-4xl lg:text-5xl",
            dark ? "text-white" : "text-primary"
          )}
        >
          {title}
        </h2>
        {subtitle ? (
          <p
            className={cn(
              "mx-auto mt-5 max-w-2xl text-base leading-relaxed md:text-lg",
              dark ? "text-white/80" : "text-muted"
            )}
          >
            {subtitle}
          </p>
        ) : null}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {onPrimaryClick ? (
            <Button size="lg" variant={dark ? "inverse" : "primary"} onClick={onPrimaryClick}>
              {primaryLabel}
            </Button>
          ) : (
            <Link
              href={primaryHref}
              className={cn(
                "inline-flex items-center gap-2 rounded-lg px-8 py-3.5 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5",
                dark
                  ? "bg-white text-primary hover:bg-cream"
                  : "bg-primary text-white hover:bg-primary-dark"
              )}
            >
              {primaryLabel}
            </Link>
          )}
          {secondaryLabel && secondaryHref ? (
            <Link
              href={secondaryHref}
              className={cn(
                "group inline-flex items-center gap-2 rounded-lg border px-8 py-3.5 text-sm font-semibold transition-all duration-300",
                dark
                  ? "border-white/30 text-white hover:border-white hover:bg-white/10"
                  : "border-border text-primary hover:border-primary/30"
              )}
            >
              {secondaryLabel}
              <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                →
              </span>
            </Link>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
