"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { LanguageToggle } from "@/components/LanguageToggle";

export function PrintToolbar() {
  const { locale, copy } = useLanguage();
  const homeHref = locale === "en" ? "/?lang=en" : "/";

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-[8.5in] flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:gap-4 sm:px-4 sm:py-3">
        <Link
          href={homeHref}
          className="surface-card inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 px-2.5 py-1.5 text-xs font-medium text-zinc-200 transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-zinc-700 hover:text-white active:scale-[0.97] sm:gap-2 sm:px-3 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span className="sm:hidden">{copy.toolbar.backMobile}</span>
          <span className="hidden sm:inline">{copy.toolbar.backDesktop}</span>
        </Link>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <span className="hidden text-xs text-zinc-400 md:inline">
            {copy.toolbar.formatHint}
          </span>
          <LanguageToggle />
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg bg-cyan-500 px-2.5 py-1.5 text-xs font-semibold text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-cyan-400 active:scale-[0.97] sm:gap-2 sm:px-3.5 sm:text-sm"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span className="sm:hidden">{copy.toolbar.printMobile}</span>
            <span className="hidden sm:inline">
              {copy.toolbar.printDesktop}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
