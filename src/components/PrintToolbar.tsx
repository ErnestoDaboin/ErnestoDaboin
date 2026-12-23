"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";

export function PrintToolbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/90 backdrop-blur-md print:hidden">
      <div className="mx-auto flex max-w-[8.5in] items-center justify-between gap-4 px-4 py-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-700 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Volver al portafolio</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden text-xs text-zinc-400 sm:inline">
            Formato Carta · 1 página
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-cyan-500 px-3.5 py-1.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-400"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Imprimir / Guardar PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}
