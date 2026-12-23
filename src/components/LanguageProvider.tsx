"use client";

import { usePathname } from "next/navigation";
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

function writeStoredLocale(next: Locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage errors (e.g., private browsing restrictions)
  }
}

function syncUrlLocale(next: Locale) {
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
}

function resolveRouteKind(rawPath: string): "home" | "cv" | "not-found" {
  if (
    typeof document !== "undefined" &&
    document.querySelector('[data-page="not-found"]')
  ) {
    return "not-found";
  }

  const stripped = rawPath
    .replace(/^\/ErnestoDaboin(?=\/|$)/i, "")
    .replace(/\/+$/, "");

  if (stripped === "" || stripped === "/") {
    return "home";
  }
  if (stripped === "/cv") {
    return "cv";
  }
  return "not-found";
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("es");
  const pathname = usePathname();

  useEffect(() => {
    function resolveFromEnvironment(): { next: Locale; hasUrlLang: boolean } {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      let storedLang: string | null = null;

      try {
        storedLang = window.localStorage.getItem(STORAGE_KEY);
      } catch {
        storedLang = null;
      }

      if (isLocale(urlLang)) {
        writeStoredLocale(urlLang);
        return { next: urlLang, hasUrlLang: true };
      }

      if (isLocale(storedLang)) {
        return { next: storedLang, hasUrlLang: false };
      }

      return { next: "es", hasUrlLang: false };
    }

    const { next: initial, hasUrlLang } = resolveFromEnvironment();
    const rafId = window.requestAnimationFrame(() => {
      setLocaleState(initial);
      document.documentElement.lang = initial;
      if (initial === "en" || hasUrlLang) {
        syncUrlLocale(initial);
      }
    });

    function onPopState() {
      const { next } = resolveFromEnvironment();
      setLocaleState(next);
      document.documentElement.lang = next;
    }

    window.addEventListener("popstate", onPopState);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;

    function computeExpectedTitle(): string {
      const currentPath = pathname || window.location.pathname;
      const kind = resolveRouteKind(currentPath);
      if (kind === "cv") return uiCopy[locale].meta.cvTitle;
      if (kind === "not-found") return uiCopy[locale].meta.notFoundTitle;
      return uiCopy[locale].meta.portfolioTitle;
    }

    function applyExpectedTitle() {
      const expected = computeExpectedTitle();
      if (document.title !== expected) {
        document.title = expected;
      }
    }

    applyExpectedTitle();

    let headObserver: MutationObserver | null = null;
    if (typeof MutationObserver !== "undefined" && document.head) {
      headObserver = new MutationObserver(() => {
        applyExpectedTitle();
      });
      headObserver.observe(document.head, {
        childList: true,
        subtree: true,
        characterData: true,
      });
    }

    return () => {
      headObserver?.disconnect();
    };
  }, [locale, pathname]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    writeStoredLocale(next);
    syncUrlLocale(next);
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
