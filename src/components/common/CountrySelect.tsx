"use client";

import { COUNTRIES } from "@/data/countries";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";

type Props = {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  className?: string;
  placeholder?: string;
  error?: string;
};

export function CountrySelect({
  id = "country",
  value,
  onChange,
  required,
  className,
  placeholder = "Select country…",
  error,
}: Props) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COUNTRIES;
    return COUNTRIES.filter((c) => c.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className={className}>
      <input
        type="search"
        aria-label="Search countries"
        placeholder="Search…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="mb-2 w-full rounded-md border border-border px-3 py-2 text-sm"
      />
      <select
        id={id}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "w-full rounded-md border border-border bg-surface px-3 py-2 text-sm",
          error && "border-error"
        )}
        size={Math.min(Math.max(filtered.length, 1), 6)}
      >
        <option value="">{placeholder}</option>
        {filtered.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      {error ? <p className="mt-1 text-xs text-error">{error}</p> : null}
    </div>
  );
}
