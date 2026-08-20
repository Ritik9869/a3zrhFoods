"use client";

import { EnquiryListLink } from "@/components/branded/EnquiryListLink";
import { Button } from "@/components/common/Button";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { useEnquiry } from "@/context/EnquiryContext";
import { Link, usePathname } from "@/i18n/navigation";
import { cn, t } from "@/lib/utils";
import type { Locale } from "@/types";
import { categories } from "../../../data/categories";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

export function Header() {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const tNav = useTranslations("nav");
  const tA11y = useTranslations("a11y");
  const { openQuick } = useEnquiry();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProductsOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    if (mobileOpen) setProductsOpen(false);
  }, [mobileOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          "relative sticky top-0 z-50 border-b border-border bg-surface shadow-header transition-shadow duration-300",
          "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-gradient-to-r after:from-transparent after:via-orange/70 after:to-transparent",
          scrolled && "shadow-floating"
        )}
      >
        <div className="container-a3zh flex h-[var(--header-height)] items-center justify-between gap-4 xl:gap-6">
          <Logo />

          <nav
            className="hidden xl:flex"
            aria-label={tA11y("mainNav")}
          >
            <ul className="flex items-center gap-1">
            <NavLink href="/" active={isActive("/")}>
              {tNav("home")}
            </NavLink>

            {/* Non-Branded / Export Products Dropdown - First in section */}
            <li ref={dropdownRef} className="relative list-none">
              <button
                type="button"
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors",
                  productsOpen || pathname === "/products" || pathname.startsWith("/products/") && !pathname.startsWith("/products/branded")
                    ? "bg-orange/10 text-orange"
                    : "text-[rgb(var(--color-text))] hover:bg-orange/5 hover:text-primary"
                )}
                aria-expanded={productsOpen}
                aria-haspopup="true"
                onClick={() => setProductsOpen((v) => !v)}
              >
                <span>Non-Branded Sourcing</span>
                <span className="rounded bg-orange/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-orange">
                  Bulk & OEM
                </span>
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {productsOpen ? (
                <div className="absolute left-0 top-full z-50 mt-2 w-[26rem] rounded-2xl border border-border bg-surface p-3 shadow-floating animate-scale-in">
                  <div className="mb-2 rounded-xl bg-orange/5 p-3 border border-orange/15">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-orange">
                        Non-Branded Export Catalogue
                      </span>
                      <Link
                        href="/products"
                        className="text-xs font-semibold text-primary underline hover:text-orange"
                        onClick={() => setProductsOpen(false)}
                      >
                        View Full Range →
                      </Link>
                    </div>
                    <p className="mt-1 text-xs text-muted">
                      11 core bulk export categories: Staples, Spices, Dry Fruits, Makhana, Rice, Seeds & more.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-1 max-h-[60vh] overflow-y-auto py-1">
                    {categories.map((category) => (
                      <Link
                        key={category.id}
                        href={`/products?category=${category.slug}`}
                        className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[rgb(var(--color-text))] hover:bg-orange/10 hover:text-primary transition-colors"
                        onClick={() => setProductsOpen(false)}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-orange/70 flex-shrink-0" />
                        <span className="truncate">{t(category.name, locale)}</span>
                      </Link>
                    ))}
                  </div>

                  <hr className="my-2 border-border" />

                  <div className="flex items-center justify-between px-2 pt-1">
                    <span className="text-xs text-muted">Also dealing in FMCG?</span>
                    <Link
                      href="/products/branded-products"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-orange"
                      onClick={() => setProductsOpen(false)}
                    >
                      <span>Branded FMCG Catalogue</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              ) : null}
            </li>

            <NavLink href="/products/branded-products" active={pathname.startsWith("/products/branded-products")}>
              {tNav("brandedProducts")}
            </NavLink>

            <NavLink href="/why-a3zh" active={isActive("/why-a3zh")}>
              {tNav("whyUs")}
            </NavLink>

            <NavLink href="/contact" active={isActive("/contact")}>
              {tNav("contact")}
            </NavLink>
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <EnquiryListLink className="hidden items-center rounded-lg px-2.5 py-2 text-sm font-semibold text-primary hover:bg-primary/5 lg:inline-flex" />
            <LanguageSwitcher className="hidden md:block" />
            <Link
              href="/contact"
              className="hidden rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-accent/90 lg:inline-flex"
            >
              {tNav("getStarted")}
            </Link>
            <Button size="sm" className="hidden rounded-lg sm:inline-flex lg:hidden" onClick={openQuick}>
              {tNav("sendEnquiry")}
            </Button>
            <button
              type="button"
              className="rounded-lg p-2.5 text-primary hover:bg-primary/5 xl:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? tA11y("closeMenu") : tA11y("openMenu")}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? (
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M3 12h18M3 6h18M3 18h18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

function NavLink({
  href,
  children,
  active,
}: {
  href: string;
  children: React.ReactNode;
  active?: boolean;
}) {
  return (
    <li className="list-none">
      <Link
        href={href}
        className={cn(
          "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
          active
            ? "bg-orange/10 text-primary font-semibold"
            : "text-[rgb(var(--color-text))] hover:bg-orange/5 hover:text-primary"
        )}
      >
        {children}
      </Link>
    </li>
  );
}
