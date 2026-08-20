import { Link } from "@/i18n/navigation";
import { companyFullName } from "@/lib/site";
import { cn } from "@/lib/utils";

type Variant = "default" | "light";

/** Header: full-color logo. Footer (light): white/orange variant for dark backgrounds. */
const LOGO_SRC = "/branding/a3zrh-logo.svg";
const LOGO_SRC_LIGHT = "/branding/a3zrh-logo-light.svg";
const LOGO_WIDTH = 755;
const LOGO_HEIGHT = 370;

export function Logo({
  className,
  imgClassName,
  variant = "default",
  onClick,
}: {
  className?: string;
  imgClassName?: string;
  variant?: Variant;
  onClick?: () => void;
}) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("inline-flex shrink-0 items-center", className)}
      aria-label={`${companyFullName} home`}
    >
      <img
        src={isLight ? LOGO_SRC_LIGHT : LOGO_SRC}
        alt={companyFullName}
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        decoding="async"
        fetchPriority="high"
        className={cn(
          "block w-auto object-contain object-left max-h-[calc(var(--header-height)-1rem)]",
          variant === "default"
            ? "h-12 sm:h-14 md:h-16 lg:h-[4.5rem]"
            : "h-12 sm:h-14 md:h-16",
          imgClassName
        )}
      />
    </Link>
  );
}
