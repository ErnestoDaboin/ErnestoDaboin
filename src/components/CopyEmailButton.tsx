"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const { copy } = useLanguage();
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  function scheduleReset() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    setCopied(true);
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
      timerRef.current = null;
    }, 2000);
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      scheduleReset();
    } catch {
      const textArea = document.createElement("textarea");
      textArea.value = email;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      scheduleReset();
    }
  }

  return (
    <div className="surface-card inline-flex max-w-full flex-wrap items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 p-1 pl-3 transition-colors duration-200 hover:border-zinc-700/90">
      <a
        href={`mailto:${email}`}
        className="inline-flex min-w-0 items-center gap-2 rounded-sm font-mono text-xs text-zinc-200 tabular-nums transition-colors duration-150 hover:text-cyan-300 sm:text-sm"
      >
        <Mail className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
        <span className="break-all sm:break-normal">{email}</span>
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={
          copied ? copy.copyEmail.copiedAria : copy.copyEmail.copyAria
        }
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium tabular-nums transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] ${
          copied
            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
            : "border-zinc-700/80 bg-zinc-800/80 text-zinc-200 hover:border-cyan-500/40 hover:text-cyan-200"
        }`}
      >
        <span className="relative h-3.5 w-3.5 shrink-0" aria-hidden="true">
          <Copy
            className={`absolute inset-0 h-3.5 w-3.5 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              copied
                ? "scale-75 opacity-0 blur-[2px]"
                : "scale-100 opacity-100 blur-[0px]"
            }`}
          />
          <Check
            className={`absolute inset-0 h-3.5 w-3.5 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              copied
                ? "scale-100 opacity-100 blur-[0px]"
                : "scale-75 opacity-0 blur-[2px]"
            }`}
          />
        </span>
        <span className="relative inline-grid place-items-center">
          <span aria-hidden="true" className="invisible col-start-1 row-start-1">
            {copy.copyEmail.copied}
          </span>
          <span
            className={`col-start-1 row-start-1 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              copied
                ? "scale-95 opacity-0 blur-[2px]"
                : "scale-100 opacity-100 blur-[0px]"
            }`}
          >
            {copy.copyEmail.copy}
          </span>
          <span
            className={`col-start-1 row-start-1 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              copied
                ? "scale-100 opacity-100 blur-[0px]"
                : "scale-95 opacity-0 blur-[2px]"
            }`}
          >
            {copy.copyEmail.copied}
          </span>
        </span>
      </button>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? copy.copyEmail.copiedAria : ""}
      </span>
    </div>
  );
}
