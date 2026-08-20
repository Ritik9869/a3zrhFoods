import { Container } from "@/components/common/Container";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

export async function EnquiryPlatformShowcase() {
  const t = await getTranslations("whyA3zh");

  const features = [
    { title: t("platformFeature1Title"), desc: t("platformFeature1Desc") },
    { title: t("platformFeature2Title"), desc: t("platformFeature2Desc") },
    { title: t("platformFeature3Title"), desc: t("platformFeature3Desc") },
  ];

  const orders = [
    { id: "A3ZRH-2401", status: t("orderStatus1") },
    { id: "A3ZRH-2398", status: t("orderStatus2") },
    { id: "A3ZRH-2395", status: t("orderStatus3") },
    { id: "A3ZRH-2390", status: t("orderStatus4") },
    { id: "A3ZRH-2385", status: t("orderStatus5") },
  ];

  return (
    <section className="section-padding bg-primary text-white">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="eyebrow-serif text-gold">{t("platformEyebrow")}</p>
            <h2 className="heading-editorial mt-5 text-3xl text-white md:text-4xl lg:text-[2.75rem]">
              {t("platformTitle")}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">{t("platformSub")}</p>
            <div className="mt-10 space-y-8">
              {features.map((f) => (
                <div key={f.title}>
                  <h3 className="text-lg font-bold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">{f.desc}</p>
                </div>
              ))}
            </div>
            <Link
              href="/enquiry"
              className="mt-10 inline-flex rounded-lg bg-white px-8 py-3.5 text-sm font-semibold text-primary transition-all hover:-translate-y-0.5 hover:bg-cream"
            >
              {t("platformCta")}
            </Link>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm md:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-gold">
              {t("platformMockLabel")}
            </p>
            <p className="mt-2 text-sm text-white/60">{t("platformMockSub")}</p>
            <div className="mt-6 flex gap-2">
              {[t("lifecycle1"), t("lifecycle2"), t("lifecycle3"), t("lifecycle4"), t("lifecycle5")].map(
                (label, i) => (
                  <div
                    key={label}
                    className={`flex-1 rounded-lg py-2 text-center text-[10px] font-bold uppercase tracking-wide ${
                      i === 2 ? "bg-orange text-white" : "bg-white/10 text-white/70"
                    }`}
                  >
                    {label}
                  </div>
                )
              )}
            </div>
            <ul className="mt-6 space-y-3">
              {orders.map((o) => (
                <li
                  key={o.id}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm"
                >
                  <span className="font-semibold text-white">{o.id}</span>
                  <span className="text-white/70">{o.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
