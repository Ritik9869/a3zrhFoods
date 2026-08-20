import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={cn("container-a3zh", className)}>{children}</div>;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  number,
  light,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  number?: string;
  light?: boolean;
}) {
  return (
    <div className={cn("mb-12 max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow ? (
        <p className={cn("eyebrow mb-4", light && "text-orange")}>
          {number ? `${number} — ${eyebrow}` : eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "heading-editorial text-3xl leading-tight tracking-tight md:text-4xl lg:text-[2.75rem]",
          light ? "text-white" : "text-primary"
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed md:text-lg",
            light ? "text-white/80" : "text-muted"
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
