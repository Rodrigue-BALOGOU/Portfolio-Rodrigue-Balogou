"use client";

// ─── i18n Context ──────────────────────────────────────────────────────────────
// Lightweight internationalization provider — no external dependencies.

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import React from "react";

export type Locale = "en" | "fr";

export interface Translatable {
  en: string;
  fr: string;
}

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (obj: Translatable) => string;
}

const STORAGE_KEY = "portfolio-locale";

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

/* ── Provider ─────────────────────────────────────────────────────────────────── */

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  // Hydrate from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === "en" || stored === "fr") {
        setLocaleState(stored);
      }
    } catch {
      // localStorage unavailable (SSR or privacy mode)
    }
  }, []);

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    try {
      localStorage.setItem(STORAGE_KEY, newLocale);
    } catch {
      // localStorage unavailable
    }
    // Update the html lang attribute for accessibility
    document.documentElement.lang = newLocale;
  }, []);

  const t = useCallback(
    (obj: Translatable): string => {
      return obj[locale] ?? obj.en;
    },
    [locale],
  );

  return React.createElement(
    I18nContext.Provider,
    { value: { locale, setLocale, t } },
    children,
  );
}

/* ── Hook ─────────────────────────────────────────────────────────────────────── */

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an <I18nProvider>");
  }
  return ctx;
}
