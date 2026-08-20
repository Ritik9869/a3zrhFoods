"use client";

import { cn } from "@/lib/utils";
import {
  harvestMonths,
  harvestProducts,
  harvestStatusLegend,
  type HarvestStatus,
} from "../../../data/harvest-calendar";
import { useTranslations } from "next-intl";

const statusStyles: Record<HarvestStatus, string> = {
  harvest: "bg-emerald-500",
  "best-buy": "bg-orange",
  available: "bg-secondary",
  "off-season": "bg-border",
};

export function HarvestCalendar() {
  const t = useTranslations("harvest");

  return (
    <div className="space-y-8">
      {/* Legend */}
      <div className="flex flex-wrap gap-4 rounded-xl border border-border bg-surface p-5">
        {harvestStatusLegend.map((item) => (
          <div key={item.id} className="flex items-center gap-2 text-sm">
            <span
              className={cn("h-3 w-3 shrink-0 rounded-sm", item.colorClass)}
              aria-hidden
            />
            <span className="font-semibold text-primary">{t(`status.${item.id}`)}</span>
            <span className="hidden text-muted sm:inline">— {t(`statusDesc.${item.id}`)}</span>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden overflow-hidden rounded-2xl border border-border bg-surface shadow-card md:block">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border bg-[rgb(var(--color-cream))]">
                <th className="sticky left-0 z-10 bg-[rgb(var(--color-cream))] px-4 py-4 text-left font-bold text-primary">
                  {t("productColumn")}
                </th>
                {harvestMonths.map((month) => (
                  <th key={month} className="px-2 py-4 text-center text-xs font-bold uppercase tracking-wider text-muted">
                    {month}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {harvestProducts.map((product) => (
                <tr key={product.id} className="border-b border-border/60 last:border-0">
                  <td className="sticky left-0 z-10 bg-surface px-4 py-3 font-semibold text-primary">
                    {product.name}
                  </td>
                  {product.months.map((status, i) => (
                    <td key={i} className="px-2 py-3 text-center">
                      <span
                        className={cn("inline-block h-6 w-6 rounded-md", statusStyles[status])}
                        title={`${product.name} — ${harvestMonths[i]}: ${t(`status.${status}`)}`}
                        aria-label={`${product.name}, ${harvestMonths[i]}: ${t(`status.${status}`)}`}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile cards */}
      <div className="space-y-4 md:hidden">
        {harvestProducts.map((product) => (
          <div key={product.id} className="rounded-xl border border-border bg-surface p-4 shadow-subtle">
            <h3 className="font-bold text-primary">{product.name}</h3>
            <div className="mt-3 grid grid-cols-4 gap-2">
              {product.months.map((status, i) => (
                <div key={i} className="text-center">
                  <span className="block text-[10px] font-bold uppercase text-muted">
                    {harvestMonths[i]}
                  </span>
                  <span
                    className={cn("mt-1 inline-block h-5 w-full rounded-sm", statusStyles[status])}
                    aria-label={`${harvestMonths[i]}: ${t(`status.${status}`)}`}
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
