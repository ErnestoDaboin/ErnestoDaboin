"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import brandIcon from "@/app/icon.svg";
import { useLanguage } from "@/components/LanguageProvider";
import { LanguageToggle } from "@/components/LanguageToggle";

export default function NotFound() {
  const { locale, copy } = useLanguage();
  const homeHref = locale === "en" ? "/?lang=en" : "/";

  return (
    <div
      data-page="not-found"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-x-clip bg-zinc-950 px-5 py-12 text-zinc-100"
    >
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-x-0 top-0 h-[420px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(6,182,212,0.12),transparent_70%)]"
      />

      <div className="fixed top-4 right-4 z-30 sm:top-6 sm:right-6">
        <LanguageToggle />
      </div>

      <main className="surface-card relative z-10 flex w-full max-w-md flex-col items-center rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-8 text-center shadow-2xl">
        <Image
          src={brandIcon}
          alt=""
          width={44}
          height={44}
          aria-hidden="true"
          priority
          className="h-11 w-11 rounded-xl shadow-md"
        />

        <span className="mt-5 inline-flex items-center rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-300">
          {copy.notFound.badge}
        </span>

        <h1 className="mt-3 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
          {copy.notFound.title}
        </h1>

        <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
          {copy.notFound.description}
        </p>

        <Link
          href={homeHref}
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-cyan-400 active:scale-[0.97]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{copy.notFound.backHome}</span>
        </Link>
      </main>
    </div>
  );
}
