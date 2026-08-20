"use client";

import { volumeOptions } from "../../../data/contact-content";
import type { Locale } from "@/types";
import { useLocale, useTranslations } from "next-intl";
import { FormEvent, useState } from "react";

const inputClass =
  "w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-[rgb(var(--color-text))] transition-colors placeholder:text-muted/70 focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20";

export function ContactInquiryForm() {
  const t = useTranslations("contact");
  const te = useTranslations("enquiry");
  const locale = useLocale() as Locale;

  const [form, setForm] = useState({
    name: "",
    company: "",
    country: "",
    email: "",
    volume: "",
    products: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [enquiryId, setEnquiryId] = useState<string | null>(null);
  const [website, setWebsite] = useState("");

  function validate() {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = te("required");
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = te("invalidEmail");
    if (!form.country.trim()) next.country = te("required");
    if (!form.message.trim() && !form.products.trim()) next.message = te("required");
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    const requirementDetails = [
      form.volume ? `${t("volumeLabel")}: ${form.volume}` : "",
      form.products ? `${t("productsLabel")}: ${form.products}` : "",
      form.message,
    ]
      .filter(Boolean)
      .join("\n\n");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: form.name,
          company: form.company,
          country: form.country,
          email: form.email,
          productOrService: form.products,
          quantity: form.volume,
          requirementDetails,
          website,
          locale,
        }),
      });
      const json = (await res.json()) as { success?: boolean; enquiryId?: string };
      if (!res.ok || !json.success) throw new Error("Failed");
      setEnquiryId(json.enquiryId ?? null);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function resetForm() {
    setForm({
      name: "",
      company: "",
      country: "",
      email: "",
      volume: "",
      products: "",
      message: "",
    });
    setErrors({});
    setEnquiryId(null);
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div
        className="rounded-2xl border border-success/30 bg-success/5 p-8 text-center"
        role="status"
        aria-live="polite"
      >
        <svg viewBox="0 0 24 24" className="mx-auto h-12 w-12 text-success" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12.5 2.5 2.5L16 9" />
        </svg>
        <h3 className="heading-editorial mt-4 text-2xl text-primary">{t("successTitle")}</h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-muted">
          {t("successBody")}{" "}
          <span className="font-medium text-primary">{form.email}</span>
        </p>
        {enquiryId ? (
          <p className="mt-3 text-sm font-medium text-secondary">
            {te("enquiryIdLabel")}: {enquiryId}
          </p>
        ) : null}
        <button
          type="button"
          onClick={resetForm}
          className="mt-6 inline-flex items-center gap-2 rounded-lg border border-primary px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
        >
          {t("sendAnother")}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-7 grid gap-4 sm:grid-cols-2" noValidate>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <FormField label={te("name")} required error={errors.name}>
        <input
          type="text"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          className={inputClass}
          placeholder={t("namePlaceholder")}
        />
      </FormField>

      <FormField label={t("companyLabel")} error={errors.company}>
        <input
          type="text"
          value={form.company}
          onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
          className={inputClass}
          placeholder={t("companyPlaceholder")}
        />
      </FormField>

      <FormField label={te("country")} required error={errors.country}>
        <input
          type="text"
          value={form.country}
          onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))}
          className={inputClass}
          placeholder={t("countryPlaceholder")}
        />
      </FormField>

      <FormField label={te("email")} required error={errors.email}>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          className={inputClass}
          placeholder={t("emailPlaceholder")}
        />
      </FormField>

      <FormField label={t("volumeLabel")} className="sm:col-span-2">
        <select
          value={form.volume}
          onChange={(e) => setForm((f) => ({ ...f, volume: e.target.value }))}
          className={`${inputClass} appearance-none bg-surface`}
        >
          <option value="">{t("volumePlaceholder")}</option>
          {volumeOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label={t("productsLabel")} className="sm:col-span-2">
        <textarea
          rows={3}
          value={form.products}
          onChange={(e) => setForm((f) => ({ ...f, products: e.target.value }))}
          className={`${inputClass} resize-y`}
          placeholder={t("productsPlaceholder")}
        />
      </FormField>

      <FormField label={te("message")} error={errors.message} className="sm:col-span-2">
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className={`${inputClass} resize-y`}
          placeholder={t("messagePlaceholder")}
        />
      </FormField>

      {status === "error" ? (
        <div
          className="sm:col-span-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800"
          role="alert"
        >
          <p className="font-medium">{te("submitFailedTitle")}</p>
          <p className="mt-1">{te("submitFailedBody")}</p>
        </div>
      ) : null}

      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-accent/90 disabled:pointer-events-none disabled:opacity-60 sm:w-auto"
        >
          {status === "loading" ? te("sendingEnquiry") : t("submitCta")}
          <span aria-hidden>→</span>
        </button>
        <p className="mt-3 text-xs text-muted">{t("responseNote")}</p>
      </div>
    </form>
  );
}

function FormField({
  label,
  required,
  error,
  children,
  className = "",
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-sm font-medium text-[rgb(var(--color-text))]">
        {label}
        {required ? <span className="text-secondary"> *</span> : null}
      </label>
      {children}
      {error ? <p className="mt-1 text-xs text-error">{error}</p> : null}
    </div>
  );
}
