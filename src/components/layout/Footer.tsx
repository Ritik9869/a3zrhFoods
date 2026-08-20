import { Container } from "@/components/common/Container";
import { Logo } from "@/components/layout/Logo";
import { companyInfo } from "../../../data/company";
import { brandedCategories } from "../../../data/branded-categories";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { getWhatsAppUrl, t as translate } from "@/lib/utils";
import type { Locale } from "@/types";

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const tNav = await getTranslations({ locale, namespace: "nav" });
  const tWhatsapp = await getTranslations({ locale, namespace: "whatsapp" });
  const whatsappUrl = getWhatsAppUrl(companyInfo.whatsapp, tWhatsapp("generalMessage"));

  const topCategories = brandedCategories.filter((c) => c.active).slice(0, 6);

  return (
    <footer className="bg-[#1B2D4F] text-white">
      <Container className="section-padding-sm grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <Logo variant="light" className="mb-5" />
          <p className="max-w-sm text-sm leading-relaxed text-white/75">{t("companySummary")}</p>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Foods and Institution for Exports
          </p>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-orange">{t("quickLinks")}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li><FooterLink href="/">{tNav("home")}</FooterLink></li>
            <li><FooterLink href="/why-a3zh">{tNav("whyUs")}</FooterLink></li>
            <li><FooterLink href="/products/branded-products">{tNav("brandedProducts")}</FooterLink></li>
            <li><FooterLink href="/products">{tNav("products")}</FooterLink></li>
            <li><FooterLink href="/contact">{tNav("contact")}</FooterLink></li>
            <li><FooterLink href="/enquiry">Enquiry List</FooterLink></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-orange">{t("products")}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            {topCategories.map((cat) => (
              <li key={cat.id}>
                <FooterLink href={`/products/branded-products?category=${cat.slug}`}>
                  {translate(cat.name, locale)}
                </FooterLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-orange">{t("information")}</h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li><FooterLink href="/privacy-policy">{t("privacy")}</FooterLink></li>
            <li><FooterLink href="/terms-and-conditions">{t("terms")}</FooterLink></li>
            <li><FooterLink href="/return-refund-policy">{t("returns")}</FooterLink></li>
            <li><FooterLink href="/sitemap">{t("sitemap")}</FooterLink></li>
          </ul>
          <div className="mt-8">
            <h3 className="text-xs font-bold uppercase tracking-wider text-orange">{t("contact")}</h3>
            <p className="mt-4 text-sm text-white/75">{companyInfo.email}</p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-sm text-white/75 transition-colors hover:text-white"
            >
              {tWhatsapp("label")}
            </a>
          </div>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/55 sm:flex-row">
          <p>© {new Date().getFullYear()} {companyInfo.name}. {t("rights")}</p>
          <div className="flex gap-4">
            <FooterLink href="/privacy-policy">{t("privacy")}</FooterLink>
            <FooterLink href="/terms-and-conditions">{t("terms")}</FooterLink>
          </div>
        </Container>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-white/75 transition-colors hover:text-white">
      {children}
    </Link>
  );
}
