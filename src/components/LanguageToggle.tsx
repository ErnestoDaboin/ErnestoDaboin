"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import type { Locale } from "@/data/profile";

const OPTIONS: ReadonlyArray<{ id: Locale; label: string }> = [
  { id: "es", label: "ES" },
  { id: "en", label: "EN" },
];

export function LanguageToggle() {
  const { locale, setLocale, copy } = useLanguage();
  const groupRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const btnRefs = useRef<Record<Locale, HTMLButtonElement | null>>({
    es: null,
    en: null,
  });

  useEffect(() => {
    function positionPill() {
      const pill = pillRef.current;
      const target = btnRefs.current[locale];
      if (!pill || !target) return;

      pill.style.transform = `translate3d(${target.offsetLeft}px, 0, 0)`;
      pill.style.width = `${target.offsetWidth}px`;
      pill.style.opacity = "1";
    }

    positionPill();

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && groupRef.current) {
      observer = new ResizeObserver(positionPill);
      observer.observe(groupRef.current);
    }

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) positionPill();
    });

    window.addEventListener("resize", positionPill, { passive: true });
    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener("resize", positionPill);
    };
  }, [locale]);

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label={copy.languageToggle.ariaLabel}
      className="surface-card relative inline-flex shrink-0 items-center rounded-lg border border-zinc-800/90 bg-zinc-900/70 p-0.5"
    >
      <span
        ref={pillRef}
        aria-hidden="true"
        style={{ opacity: 0, width: 0 }}
        className="pointer-events-none absolute top-0.5 bottom-0.5 left-0 rounded-md border border-cyan-500/35 bg-cyan-500/15 transition-[transform,width,opacity] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] will-change-[transform,width]"
      />

      {OPTIONS.map((option) => {
        const isActive = locale === option.id;
        return (
          <button
            key={option.id}
            type="button"
            ref={(node) => {
              btnRefs.current[option.id] = node;
            }}
            onClick={() => setLocale(option.id)}
            aria-pressed={isActive}
            className={`relative z-10 cursor-pointer rounded-md px-2 py-1 font-mono text-[11px] font-semibold tracking-wide transition-colors duration-150 active:scale-[0.95] ${
              isActive
                ? "text-cyan-200"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
