import { redirect } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/config";
import { setRequestLocale } from "next-intl/server";

type Props = {
  params: Promise<{ locale: AppLocale }>;
};

/** Alias route — canonical branded catalogue lives at /products/branded-products */
export default async function BrandsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  redirect({ href: "/products/branded-products", locale });
}
