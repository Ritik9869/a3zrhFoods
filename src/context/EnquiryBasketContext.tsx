"use client";

import type { EnquiryBasketItem } from "@/types/branded";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const STORAGE_KEY = "a3zh-enquiry-basket";

type EnquiryBasketContextValue = {
  items: EnquiryBasketItem[];
  count: number;
  addItem: (item: Omit<EnquiryBasketItem, "quantity" | "unit"> & Partial<Pick<EnquiryBasketItem, "quantity" | "unit">>) => void;
  removeItem: (productId: string) => void;
  updateItem: (productId: string, patch: Partial<Pick<EnquiryBasketItem, "quantity" | "unit">>) => void;
  clearAll: () => void;
  hasItem: (productId: string) => boolean;
  lastAdded?: string;
  clearLastAdded: () => void;
};

const EnquiryBasketContext = createContext<EnquiryBasketContextValue | null>(null);

function loadItems(): EnquiryBasketItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as EnquiryBasketItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function EnquiryBasketProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<EnquiryBasketItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [lastAdded, setLastAdded] = useState<string>();

  useEffect(() => {
    setItems(loadItems());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = useCallback(
    (
      item: Omit<EnquiryBasketItem, "quantity" | "unit"> &
        Partial<Pick<EnquiryBasketItem, "quantity" | "unit">>
    ) => {
      setItems((prev) => {
        const existing = prev.find((p) => p.productId === item.productId);
        if (existing) return prev;
        return [
          ...prev,
          {
            ...item,
            quantity: item.quantity ?? "1",
            unit: item.unit ?? "",
          },
        ];
      });
      setLastAdded(item.productId);
    },
    []
  );

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((p) => p.productId !== productId));
  }, []);

  const updateItem = useCallback(
    (productId: string, patch: Partial<Pick<EnquiryBasketItem, "quantity" | "unit">>) => {
      setItems((prev) =>
        prev.map((p) => (p.productId === productId ? { ...p, ...patch } : p))
      );
    },
    []
  );

  const clearAll = useCallback(() => setItems([]), []);

  const hasItem = useCallback(
    (productId: string) => items.some((p) => p.productId === productId),
    [items]
  );

  const clearLastAdded = useCallback(() => setLastAdded(undefined), []);

  const value = useMemo(
    () => ({
      items,
      count: items.length,
      addItem,
      removeItem,
      updateItem,
      clearAll,
      hasItem,
      lastAdded,
      clearLastAdded,
    }),
    [items, addItem, removeItem, updateItem, clearAll, hasItem, lastAdded, clearLastAdded]
  );

  return (
    <EnquiryBasketContext.Provider value={value}>{children}</EnquiryBasketContext.Provider>
  );
}

export function useEnquiryBasket() {
  const ctx = useContext(EnquiryBasketContext);
  if (!ctx) throw new Error("useEnquiryBasket must be used within EnquiryBasketProvider");
  return ctx;
}
