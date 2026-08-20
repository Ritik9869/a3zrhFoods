"use client";

import { Button } from "@/components/common/Button";
import { CountrySelect } from "@/components/common/CountrySelect";
import type { EnquiryPayload, Locale } from "@/types";
import { useLocale, useTranslations } from "next-intl";
import { FormEvent, useRef, useState } from "react";

type Props = {
  type: EnquiryPayload["type"];
  productSlug?: string;
  productName?: string;
  onSuccess?: () => void;
  /** When false, success panel stays until user clicks Close (use in modals). */
  autoDismiss?: boolean;
};

const initial = {
  productOrService: "",
  name: "",
  email: "",
  country: "",
  quantity: "",
  unit: "",
  purpose: "" as "" | "reselling" | "end_use",
  requirementDetails: "",
};

export function EnquiryForm({
  type,
  productSlug,
  productName,
  onSuccess,
  autoDismiss = true,
}: Props) {
  const t = useTranslations("enquiry");
  const locale = useLocale() as Locale;
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({
    ...initial,
    productOrService: productName || "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [submitted, setSubmitted] = useState(false);
  const [enquiryId, setEnquiryId] = useState<string | null>(null);
  const [validationSummary, setValidationSummary] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  function validate() {
    const next: Record<string, string> = {};
    if (!form.name.trim()) next.name = t("required");
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = t("invalidEmail");
    if (!form.country.trim()) next.country = t("required");
    if (type === "general" && !form.productOrService.trim())
      next.productOrService = t("required");
    if (form.quantity && !/^\d+(\.\d+)?$/.test(form.quantity))
      next.quantity = t("invalidQuantity");
    if (!form.requirementDetails.trim()) next.requirementDetails = t("required");
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitted) return;
    setValidationSummary(false);
    if (!validate()) {
      setValidationSummary(true);
      formRef.current?.querySelector<HTMLElement>("[data-error='true'], .text-error")?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type,
          productSlug,
          productName: productName || form.productOrService,
          ...form,
          purpose: form.purpose || undefined,
          website,
          locale,
        } satisfies EnquiryPayload & { website?: string }),
      });
      const json = (await res.json()) as { success?: boolean; enquiryId?: string };
      if (!res.ok || !json.success) throw new Error("Failed");
      setEnquiryId(json.enquiryId ?? null);
      setStatus("success");
      setSubmitted(true);
      if (autoDismiss) {
        onSuccess?.();
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="space-y-4" role="status" aria-live="polite">
        <div className="rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          <p className="font-medium">{t("enquirySentTitle")}</p>
          <p className="mt-2 text-green-700">{t("enquirySentBody")}</p>
          {enquiryId ? (
            <p className="mt-3 font-medium">
              {t("enquiryIdLabel")}: {enquiryId}
            </p>
          ) : null}
        </div>
        {!autoDismiss || onSuccess ? (
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              onSuccess?.();
            }}
          >
            {t("close")}
          </Button>
        ) : null}
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      {validationSummary && Object.keys(errors).length > 0 ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">
          {t("validationSummary")}
        </div>
      ) : null}
      {type === "product" && productName ? (
        <div>
          <label className="mb-1 block text-sm font-medium">{t("productName")}</label>
          <input
            readOnly
            value={productName}
            className="w-full rounded-md border border-border bg-surface-muted px-3 py-2 text-sm"
          />
        </div>
      ) : null}

      {type !== "product" ? (
        <Field
          label={t("productOrService")}
          error={errors.productOrService}
          value={form.productOrService}
          onChange={(v) => setForm((f) => ({ ...f, productOrService: v }))}
        />
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("name")} error={errors.name} value={form.name} onChange={(v) => setForm((f) => ({ ...f, name: v }))} required />
        <Field label={t("email")} error={errors.email} type="email" value={form.email} onChange={(v) => setForm((f) => ({ ...f, email: v }))} required />
      </div>

      <Field label={t("country")} error={errors.country} value={form.country} onChange={(v) => setForm((f) => ({ ...f, country: v }))} required countrySelect />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("quantity")} error={errors.quantity} value={form.quantity} onChange={(v) => setForm((f) => ({ ...f, quantity: v }))} />
        <Field label={t("unit")} value={form.unit} onChange={(v) => setForm((f) => ({ ...f, unit: v }))} />
      </div>

      {type === "product" ? (
        <fieldset>
          <legend className="mb-2 text-sm font-medium">{t("purpose")}</legend>
          <div className="flex flex-wrap gap-4 text-sm">
            {(["reselling", "end_use"] as const).map((p) => (
              <label key={p} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="purpose"
                  checked={form.purpose === p}
                  onChange={() => setForm((f) => ({ ...f, purpose: p }))}
                />
                {p === "reselling" ? t("purposeReselling") : t("purposeEndUse")}
              </label>
            ))}
          </div>
        </fieldset>
      ) : null}

      <div>
        <label htmlFor="requirementDetails" className="mb-1 block text-sm font-medium">
          {t("requirementDetails")} <span className="text-error">*</span>
        </label>
        <textarea
          id="requirementDetails"
          rows={4}
          value={form.requirementDetails}
          onChange={(e) => setForm((f) => ({ ...f, requirementDetails: e.target.value }))}
          className="w-full rounded-md border border-border px-3 py-2 text-sm"
        />
        {errors.requirementDetails ? <p className="mt-1 text-xs text-error">{errors.requirementDetails}</p> : null}
      </div>

      {status === "error" ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">
          <p className="font-medium">{t("submitFailedTitle")}</p>
          <p className="mt-1">{t("submitFailedBody")}</p>
        </div>
      ) : null}

      <Button type="submit" disabled={status === "loading" || submitted} className="w-full sm:w-auto">
        {status === "loading" ? t("sendingEnquiry") : t("submit")}
      </Button>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  required,
  countrySelect,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
  countrySelect?: boolean;
}) {
  const id = label.replace(/\s+/g, "-").toLowerCase();
  return (
    <div>
      <label htmlFor={countrySelect ? "country" : id} className="mb-1 block text-sm font-medium">
        {label} {required ? <span className="text-error">*</span> : null}
      </label>
      {countrySelect ? (
        <CountrySelect id="country" value={value} onChange={onChange} required={required} error={error} />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-md border border-border px-3 py-2 text-sm"
        />
      )}
      {error && !countrySelect ? (
        <p className="mt-1 text-xs text-error" data-error="true">
          {error}
        </p>
      ) : null}
    </div>
  );
}
