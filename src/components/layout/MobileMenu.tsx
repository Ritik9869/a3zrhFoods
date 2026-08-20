"use client";

import { Button } from "@/components/common/Button";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Logo } from "@/components/layout/Logo";
import { useEnquiry } from "@/context/EnquiryContext";
import { Link } from "@/i18n/navigation";
import { t } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";
import { categories } from "../../../data/categories";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: Props) {
  const locale = useLocale() as Locale;
  const tNav = useTranslations("nav");
  const tA11y = useTranslations("a11y");
  const { openQuick } = useEnquiry();
  const [nonBrandedExpanded, setNonBrandedExpanded] = useState(true);

  useEffect(() => {
    if (!open) {
      return;
    }
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-[80] bg-primary/50 backdrop-blur-[2px] transition-opacity lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        aria-hidden={!open}
        onClick={onClose}
      />
      <aside
        id="mobile-menu"
        className={cn(
          "fixed inset-y-0 right-0 z-[90] flex w-full max-w-sm flex-col bg-surface shadow-xl transition-transform duration-300 lg:hidden",
          open ? "translate-x-0" : "translate-x-full"
        )}
        aria-hidden={!open}
        aria-label={tA11y("mainNav")}
      >
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <Logo onClick={onClose} imgClassName="h-10 w-auto" />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-muted hover:bg-surface-muted"
            aria-label={tA11y("closeMenu")}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-4">
          <ul className="space-y-1.5">
            <MobileNavLink href="/" onClick={onClose}>{tNav("home")}</MobileNavLink>

            {/* Non-Branded Products First */}
            <li className="pt-2">
              <div className="flex items-center justify-between rounded-lg bg-orange/10 px-3 py-2 text-primary font-bold">
                <span className="text-xs uppercase tracking-wide text-orange">
                  Non-Branded Sourcing (Bulk / OEM)
                </span>
                <button
                  type="button"
                  onClick={() => setNonBrandedExpanded((v) => !v)}
                  className="text-orange"
                  aria-label="Toggle categories"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className={cn("h-4 w-4 transition-transform", nonBrandedExpanded && "rotate-180")}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>

              {nonBrandedExpanded ? (
                <ul className="mt-1 space-y-0.5 border-l-2 border-orange/20 pl-3 ml-2">
                  <MobileNavLink href="/products" onClick={onClose} indent className="font-semibold text-orange">
                    View All Non-Branded Products →
                  </MobileNavLink>
                  {categories.map((category) => (
                    <li key={category.id}>
                      <Link
                        href={`/products?category=${category.slug}`}
                        className="block rounded-md px-3 py-1.5 text-xs font-medium text-muted hover:bg-orange/5 hover:text-primary"
                        onClick={onClose}
                      >
                        {t(category.name, locale)}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>

            {/* Branded Products Section */}
            <MobileNavLink href="/products/branded-products" onClick={onClose} className="pt-2 font-semibold">
              {tNav("brandedProducts")} (FMCG)
            </MobileNavLink>

            <MobileNavLink href="/why-a3zh" onClick={onClose}>{tNav("whyUs")}</MobileNavLink>
            <MobileNavLink href="/contact" onClick={onClose}>{tNav("contact")}</MobileNavLink>
          </ul>
        </nav>

        <div className="border-t border-border p-4 space-y-3">
          <LanguageSwitcher className="w-full" />
          <Button className="w-full" onClick={() => { onClose(); openQuick(); }}>
            {tNav("sendEnquiry")}
          </Button>
        </div>
      </aside>
    </>
  );
}

function MobileNavLink({
  href,
  children,
  onClick,
  indent = false,
  className,
}: {
  href: string;
  children: React.ReactNode;
  onClick: () => void;
  indent?: boolean;
  className?: string;
}) {
  return (
    <li>
      <Link
        href={href}
        onClick={onClick}
        className={cn(
          "block rounded-lg px-3 py-2 text-sm font-medium text-[rgb(var(--color-text))] transition-colors hover:bg-orange/5 hover:text-primary",
          indent && "text-muted",
          className
        )}
      >
        {children}
      </Link>
    </li>
  );
}
