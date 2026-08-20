import { SiteLayout } from "@/components/layout/SiteLayout";
import { locales, rtlLocales, type AppLocale } from "@/i18n/config";
import { siteName, siteUrl } from "@/lib/site";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { manrope, playfair } from "@/lib/fonts";
import "../globals.css";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  return {
    title: {
      default: `${siteName} | ${t("title")}`,
      template: `%s | ${siteName}`,
    },
    description: t("subtitle"),
    alternates: {
      canonical: `${siteUrl}/${locale}`,
      languages: Object.fromEntries(locales.map((l) => [l, `${siteUrl}/${l}`])),
    },
    icons: {
      icon: "/branding/a3zrh-logo.svg",
      apple: "/branding/a3zrh-logo.svg",
    },
    openGraph: {
      title: siteName,
      description: t("subtitle"),
      url: `${siteUrl}/${locale}`,
      siteName,
      locale,
      type: "website",
      images: [{ url: `${siteUrl}/branding/og-image.svg`, width: 1200, height: 630, alt: siteName }],
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!locales.includes(locale as AppLocale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const dir = rtlLocales.includes(locale as AppLocale) ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir}>
      <body className={`${manrope.variable} ${playfair.variable} font-sans antialiased overflow-x-hidden`}>
        <NextIntlClientProvider locale={locale} messages={messages} key={locale}>
          <SiteLayout locale={locale as AppLocale}>{children}</SiteLayout>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
