"use client";

import { Button } from "@/components/common/Button";
import { CountrySelect } from "@/components/common/CountrySelect";
import { Container } from "@/components/common/Container";
import { useEnquiryBasket } from "@/context/EnquiryBasketContext";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/types";
import { generateBulkWhatsAppMessage } from "@/lib/branded-catalog";
import { getWhatsAppUrl } from "@/lib/utils";
import { useLocale, useTranslations } from "next-intl";
import { FormEvent, useState } from "react";

export function EnquiryListClient() {
  const tb = useTranslations("brandedProducts");
  const te = useTranslations("enquiry");
  const locale = useLocale() as Locale;
  const { items, updateItem, removeItem, clearAll } = useEnquiryBasket();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [enquiryId, setEnquiryId] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    country: "",
    city: "",
    requirementDetails: "",
    website: "" as string, // honeypot
  });

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918076025075";
  const whatsappUrl = getWhatsAppUrl(
    whatsappNumber,
    generateBulkWhatsAppMessage(
      items.map((i) => ({ productName: i.productName, brandName: i.brandName }))
    )
  );

  function validate() {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = te("required");
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = te("invalidEmail");
    }
    if (!form.country.trim()) next.country = te("required");
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "loading" || status === "success") return;
    if (items.length === 0) return;
    if (!validate()) return;

    setStatus("loading");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "bulk",
          items,
          name: form.name.trim(),
          company: form.company.trim() || undefined,
          email: form.email.trim(),
          country: form.country.trim(),
          city: form.city.trim() || undefined,
          requirementDetails: form.requirementDetails.trim() || "Bulk product enquiry via A3ZRH website.",
          website: form.website,
          locale,
        }),
      });
      const json = (await res.json()) as { success?: boolean; enquiryId?: string; error?: string };
      if (!res.ok || !json.success) throw new Error(json.error || "Failed");
      setEnquiryId(json.enquiryId ?? null);
      setStatus("success");
      clearAll();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <Container className="py-12">
        <div className="mx-auto max-w-lg rounded-xl border border-green-200 bg-green-50 p-8 text-center">
          <p className="text-2xl font-bold text-green-800">✓</p>
          <h2 className="mt-2 text-xl font-bold text-green-900">{te("enquirySentTitle")}</h2>
          <p className="mt-3 text-green-800">{te("enquirySentBody")}</p>
          {enquiryId ? (
            <p className="mt-4 rounded-md bg-white/80 px-4 py-3 text-sm text-green-900">
              {te("enquiryIdLabel")}: <strong>{enquiryId}</strong>
            </p>
          ) : null}
          <Link
            href="/products/branded-products"
            className="mt-6 inline-flex rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
          >
            {te("continueBrowsing")}
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <>
      <section className="hero-dark-shell border-b border-border">
        <div className="trade-grid absolute inset-0" aria-hidden />
        <Container className="relative py-14 md:py-16">
          <p className="eyebrow text-gold">{tb("enquiryListTitle")}</p>
          <h1 className="heading-editorial mt-3 text-3xl text-white md:text-4xl">{tb("enquiryListTitle")}</h1>
          <p className="mt-3 max-w-2xl text-white/80">{tb("enquiryListSub")}</p>
        </Container>
      </section>

      <Container className="py-10">
      {items.length === 0 ? (
        <div className="mt-8 rounded-xl border border-border bg-surface p-8 text-center">
          <p className="text-muted">{tb("emptyEnquiry")}</p>
          <Link
            href="/products/branded-products"
            className="mt-4 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-white"
          >
            {tb("browseBrands")}
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-6 text-sm font-semibold uppercase tracking-wide text-secondary">
            {tb("productsSelected", { count: items.length })}
          </p>
          <div className="mt-4 space-y-4">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium uppercase text-muted">{item.brandName}</p>
                  <p className="font-medium">{item.productName}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <label className="sr-only" htmlFor={`qty-${item.productId}`}>
                    {te("quantity")}
                  </label>
                  <input
                    id={`qty-${item.productId}`}
                    type="text"
                    inputMode="numeric"
                    value={item.quantity}
                    onChange={(e) => updateItem(item.productId, { quantity: e.target.value })}
                    placeholder={te("quantity")}
                    className="w-20 rounded-md border border-border px-2 py-1.5 text-sm"
                  />
                  <input
                    type="text"
                    value={item.unit}
                    onChange={(e) => updateItem(item.productId, { unit: e.target.value })}
                    placeholder={te("unit")}
                    className="w-24 rounded-md border border-border px-2 py-1.5 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeItem(item.productId)}
                    className="text-sm text-error hover:underline"
                  >
                    {tb("remove")}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={clearAll} className="text-sm text-muted hover:underline">
              {tb("clearAll")}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-accent hover:underline"
            >
              {tb("whatsappBulk")}
            </a>
          </div>

          <form onSubmit={handleSubmit} className="mt-10 max-w-xl space-y-4" noValidate>
            <h2 className="font-serif text-xl font-semibold">{tb("customerDetails")}</h2>

            {/* Honeypot — hidden from users */}
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
              <label htmlFor="website">Website</label>
              <input
                id="website"
                tabIndex={-1}
                autoComplete="off"
                value={form.website}
                onChange={(e) => setForm({ ...form, website: e.target.value })}
              />
            </div>

            <Field label={te("name")} required error={errors.name}>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-md border border-border px-3 py-2 text-sm"
              />
            </Field>
            <Field label={te("company")}>
              <input
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full rounded-md border border-border px-3 py-2 text-sm"
              />
            </Field>
            <Field label={te("businessEmail")} required error={errors.email}>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-md border border-border px-3 py-2 text-sm"
              />
            </Field>
            <Field label={te("country")} required error={errors.country}>
              <CountrySelect
                value={form.country}
                onChange={(v) => setForm({ ...form, country: v })}
                required
              />
            </Field>
            <Field label={te("city")}>
              <input
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full rounded-md border border-border px-3 py-2 text-sm"
              />
            </Field>
            <Field label={te("message")}>
              <textarea
                rows={4}
                value={form.requirementDetails}
                onChange={(e) => setForm({ ...form, requirementDetails: e.target.value })}
                placeholder={tb("bulkPlaceholder")}
                className="w-full rounded-md border border-border px-3 py-2 text-sm"
              />
            </Field>
            {status === "error" && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">
                <p className="font-medium">{te("submitFailedTitle")}</p>
                <p className="mt-1">{te("submitFailedBody")}</p>
              </div>
            )}
            <Button type="submit" size="lg" disabled={status === "loading"}>
              {status === "loading" ? te("sendingEnquiry") : tb("submitEnquiry")}
            </Button>
          </form>
        </>
      )}
    </Container>
    </>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium">
        {label}
        {required ? " *" : ""}
      </label>
      {children}
      {error ? <p className="mt-1 text-xs text-error">{error}</p> : null}
    </div>
  );
}
