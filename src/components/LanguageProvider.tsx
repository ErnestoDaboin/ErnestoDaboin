"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  profiles,
  uiCopy,
  type Locale,
  type Profile,
  type UiCopy,
} from "@/data/profile";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  profile: Profile;
  copy: UiCopy;
}

const STORAGE_KEY = "ed-lang";

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLocale(value: string | null): value is Locale {
  return value === "es" || value === "en";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    let storedLang: string | null = null;

    try {
      storedLang = window.localStorage.getItem(STORAGE_KEY);
    } catch {
      storedLang = null;
    }

    const initial: Locale | null = isLocale(urlLang)
      ? urlLang
      : isLocale(storedLang)
        ? storedLang
        : null;

    if (!initial || initial === "es") return;

    const rafId = window.requestAnimationFrame(() => {
      setLocaleState(initial);
      document.documentElement.lang = initial;
    });

    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;

    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors (e.g., private browsing restrictions)
    }

    try {
      const url = new URL(window.location.href);
      if (next === "es") {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", next);
      }
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore history API errors
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      profile: profiles[locale],
      copy: uiCopy[locale],
    }),
    [locale, setLocale],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
