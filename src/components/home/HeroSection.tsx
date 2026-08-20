"use client";

import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { useEnquiry } from "@/context/EnquiryContext";
import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";

export function HeroSection() {
  const t = useTranslations("hero");
  const { openGeneral } = useEnquiry();

  return (
    <section className="relative overflow-hidden bg-hero-gradient text-white">
      <div className="trade-grid absolute inset-0" aria-hidden />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_0%,rgba(237,125,38,0.2),transparent_55%)]"
        aria-hidden
      />

      <Container className="relative section-padding pb-20 md:pb-24">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="max-w-2xl animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-orange">
              <span>Premium Indian Products For The World</span>
            </div>

            <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.08] tracking-tight md:text-5xl lg:text-[3.25rem]">
              Non-Branded Bulk Sourcing & Branded FMCG Export
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
              Delivering the finest quality Indian staples, spices, dry fruits, makhana, rice, seeds, handicrafts and FMCG brands with private label packaging, bulk supply and worldwide export compliance.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 rounded-lg bg-accent px-7 py-3.5 text-sm font-semibold text-white shadow-floating transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent/90"
              >
                <span>Non-Branded Catalogue</span>
                <span className="transition-transform group-hover:translate-x-1" aria-hidden>
                  →
                </span>
              </Link>
              <Link
                href="/products/branded-products"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/20"
              >
                Branded FMCG Range
              </Link>
              <Button variant="onDark" size="lg" onClick={openGeneral} className="rounded-lg">
                {t("sendEnquiry")}
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              {[
                "Private Label / OEM",
                "Non-Branded Bulk Sourcing",
                "Staples & Pulses",
                "Spices & Masalas",
                "Dry Fruits & Makhana",
                "FMCG Brands",
                "Global Logistics",
              ].map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium text-white/90"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-up-delay lg:pl-4">
            <HeroVisual />
          </div>
        </div>
      </Container>
    </section>
  );
}

function HeroVisual() {
  const categories = [
    { label: "Staples & Pulses", from: "#1a3a2a", to: "#0E8F73", count: "19+ Varieties" },
    { label: "Spices & Masalas", from: "#4a2010", to: "#C45C26", count: "24+ Spices" },
    { label: "Dry Fruits & Makhana", from: "#3d2018", to: "#A0522D", count: "27+ Items" },
    { label: "Rice & Beverages", from: "#1B2D4F", to: "#12203A", count: "24+ Varieties" },
    { label: "Handicrafts & Antiques", from: "#4a2a10", to: "#8B6914", count: "22+ Crafts" },
    { label: "Paper & Packaging", from: "#1a2840", to: "#087F8C", count: "12+ Products" },
  ];

  return (
    <div className="relative mx-auto max-w-md lg:max-w-none">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm shadow-floating">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-orange">
            Export Product Spectrum
          </span>
          <span className="text-[11px] text-white/70">100% Indian Sourcing</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {categories.map((item) => (
            <div
              key={item.label}
              className="flex min-h-[105px] flex-col justify-between rounded-xl p-3.5 transition-transform hover:scale-102"
              style={{
                background: `linear-gradient(145deg, ${item.from}99, ${item.to})`,
              }}
            >
              <span className="text-[10px] font-semibold text-white/75">
                {item.count}
              </span>
              <div>
                <span className="text-[9px] font-bold uppercase tracking-widest text-orange/90 block">
                  Export
                </span>
                <span className="text-xs font-bold leading-tight text-white block mt-0.5">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute -bottom-4 -right-2 rounded-xl border border-orange/40 bg-primary px-5 py-3 text-xs font-semibold text-orange shadow-floating md:-right-4">
        Private Label · OEM · Bulk Export
      </div>
    </div>
  );
}
