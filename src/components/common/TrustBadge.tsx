import { cn } from "@/lib/utils";

type Props = {
  label: string;
  description?: string;
  className?: string;
};

export function TrustBadge({ label, description, className }: Props) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-xl border border-border bg-surface px-5 py-4 shadow-subtle transition-all duration-300 hover:border-orange/30 hover:shadow-card",
        className
      )}
    >
      <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-orange" aria-hidden />
      <div>
        <p className="text-sm font-bold text-primary">{label}</p>
        {description ? (
          <p className="mt-0.5 line-clamp-2 text-xs text-muted">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
