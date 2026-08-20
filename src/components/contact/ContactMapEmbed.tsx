import { companyInfo } from "../../../data/company";
import { getTranslations } from "next-intl/server";
import { t as translate } from "@/lib/utils";
import type { Locale } from "@/types";

export async function ContactMapEmbed({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "contact" });
  const { mapLat, mapLng } = companyInfo;
  const address = translate(companyInfo.address, locale);

  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-card">
      <div className="border-b border-border px-5 py-4">
        <h3 className="font-display text-lg font-semibold text-primary">{t("mapTitle")}</h3>
        <p className="mt-1 text-sm text-muted">{address}</p>
      </div>
      <div className="relative aspect-[4/3] w-full bg-surface-muted">
        {mapLat != null && mapLng != null ? (
          <iframe
            title={t("mapTitle")}
            src={`https://maps.google.com/maps?q=${mapLat},${mapLng}&z=14&output=embed`}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        ) : (
          <div className="flex h-full min-h-[16rem] items-center justify-center p-6 text-center text-sm text-muted">
            {t("mapPlaceholder")}
          </div>
        )}
      </div>
    </div>
  );
}
