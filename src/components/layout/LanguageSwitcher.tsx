"use client";

import { localeGroups, localeNames, locales, type AppLocale } from "@/i18n/config";
import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale() as AppLocale;
  const t = useTranslations("nav");
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  const grouped = new Set(localeGroups.flatMap((g) => g.locales));
  const ungrouped = locales.filter((l) => !grouped.has(l));

  return (
    <label className={className}>
      <span className="sr-only">{t("language")}</span>
      <select
        value={locale}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.value as AppLocale;
          if (next === locale) return;
          startTransition(() => {
            router.replace(pathname, { locale: next });
            router.refresh();
          });
        }}
        className="max-w-[11rem] rounded-md border border-border bg-surface px-2 py-1.5 text-sm"
        aria-label={t("language")}
      >
        {localeGroups.map((group) => (
          <optgroup key={group.label} label={group.label}>
            {group.locales.map((l) => (
              <option key={l} value={l}>
                {localeNames[l]}
              </option>
            ))}
          </optgroup>
        ))}
        {ungrouped.length > 0 ? (
          <optgroup label="Other">
            {ungrouped.map((l) => (
              <option key={l} value={l}>
                {localeNames[l]}
              </option>
            ))}
          </optgroup>
        ) : null}
      </select>
    </label>
  );
}
