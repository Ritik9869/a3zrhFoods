import { cn } from "@/lib/utils";

type Props = {
  label: string;
  maxHeight?: number;
  className?: string;
};

/** Neutral slot for a brand logo — not a fabricated mark */
export function BrandLogoPlaceholder({ label, maxHeight = 64, className }: Props) {
  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl border border-dashed border-border/70 bg-surface-muted/40 px-8",
        className
      )}
      style={{ height: maxHeight, minWidth: 140 }}
      role="img"
      aria-label={`${label} logo pending`}
      title={`${label} — add official logo to /public/brands/`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className="h-7 w-7 text-border"
        aria-hidden
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <circle cx="8.5" cy="10" r="1.5" fill="currentColor" stroke="none" />
        <path d="M3 16l5.5-5.5 4 4L16 11l5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}
