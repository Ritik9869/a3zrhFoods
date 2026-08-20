import { Container } from "@/components/common/Container";
import { getTranslations } from "next-intl/server";

function TrustIcon({ type }: { type: "box" | "globe" | "handshake" | "check" }) {
  const paths = {
    box: "M4 8l8-4 8 4v8l-8 4-8-4V8z",
    globe: "M12 3a9 9 0 100 18 9 9 0 000-18zm0 0v18M3 12h18",
    handshake: "M8 12l4 4 8-8",
    check: "M6 12l4 4 8-8",
  };
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-secondary/20 bg-secondary/5">
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-secondary" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
        <path d={paths[type]} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export async function TrustStrip() {
  const t = await getTranslations("home");

  const items = [
    { title: t("trustBrandedTitle"), desc: t("trustBrandedDesc"), icon: "box" as const },
    { title: t("trustBulkTitle"), desc: t("trustBulkDesc"), icon: "globe" as const },
    { title: t("trustGlobalTitle"), desc: t("trustGlobalDesc"), icon: "handshake" as const },
    { title: t("trustServiceTitle"), desc: t("trustServiceDesc"), icon: "check" as const },
  ];

  return (
    <section className="border-b border-border bg-surface">
      <Container className="py-8 md:py-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.title} className="flex gap-4">
              <TrustIcon type={item.icon} />
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wide text-primary">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
