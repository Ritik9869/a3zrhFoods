import { Container } from "@/components/common/Container";
import { companyInfo } from "../../../data/company";
import { getTranslations } from "next-intl/server";
import { t as translate } from "@/lib/utils";
import type { Locale } from "@/types";

export async function MapSection({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "contact" });
  const { mapLat, mapLng } = companyInfo;

  return (
    <section className="section-padding section-muted">
      <Container>
        <h2 className="font-display text-2xl font-semibold">{t("mapTitle")}</h2>
        <p className="mt-2 text-sm text-muted">{translate(companyInfo.address, locale)}</p>
        <div className="mt-6 overflow-hidden rounded-xl border border-border bg-surface">
          {mapLat != null && mapLng != null ? (
            <iframe
              title={t("mapTitle")}
              src={`https://maps.google.com/maps?q=${mapLat},${mapLng}&z=14&output=embed`}
              className="h-80 w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div className="flex h-80 items-center justify-center p-6 text-center text-sm text-muted">
              {t("mapPlaceholder")}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
