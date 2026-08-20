"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";

type EnquiryMode = "general" | "quick" | "product" | null;

type EnquiryContextValue = {
  mode: EnquiryMode;
  productSlug?: string;
  productName?: string;
  openGeneral: () => void;
  openQuick: () => void;
  openProduct: (slug: string, name: string) => void;
  close: () => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<EnquiryMode>(null);
  const [productSlug, setProductSlug] = useState<string>();
  const [productName, setProductName] = useState<string>();

  const close = useCallback(() => {
    setMode(null);
    setProductSlug(undefined);
    setProductName(undefined);
  }, []);

  const value = useMemo(
    () => ({
      mode,
      productSlug,
      productName,
      openGeneral: () => setMode("general"),
      openQuick: () => setMode("quick"),
      openProduct: (slug: string, name: string) => {
        setProductSlug(slug);
        setProductName(name);
        setMode("product");
      },
      close,
    }),
    [mode, productSlug, productName, close]
  );

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>;
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used within EnquiryProvider");
  return ctx;
}
