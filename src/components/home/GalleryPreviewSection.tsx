import { Container, SectionHeading } from "@/components/common/Container";
import { Link } from "@/i18n/navigation";
import { galleryItems } from "../../../data/gallery";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

export async function GalleryPreviewSection() {
  const t = await getTranslations("home");
  const preview = galleryItems.slice(0, 4);

  return (
    <section className="section-padding section-muted overflow-hidden">
      <Container>
        <SectionHeading
          eyebrow={t("galleryEyebrow")}
          title={t("galleryTitle")}
          subtitle={t("gallerySub")}
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {preview.map((item) => (
            <div
              key={item.id}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface shadow-subtle"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width:768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/gallery"
            className="inline-flex rounded-lg border border-primary/20 bg-surface px-8 py-3.5 text-sm font-semibold text-primary transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-card"
          >
            {t("galleryCta")}
          </Link>
        </div>
      </Container>
    </section>
  );
}
