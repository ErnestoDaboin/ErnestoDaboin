"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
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
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  }

  return (
    <div className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/60 p-1 pl-3">
      <a
        href={`mailto:${email}`}
        className="inline-flex items-center gap-2 font-mono text-sm text-zinc-200 transition-colors hover:text-cyan-300"
      >
        <Mail className="h-4 w-4 text-cyan-400" aria-hidden="true" />
        <span>{email}</span>
      </a>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Correo copiado" : "Copiar correo electrónico"}
        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
          copied
            ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
            : "border-zinc-700/80 bg-zinc-800/80 text-zinc-200 hover:border-cyan-500/40 hover:text-cyan-200"
        }`}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copiado</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copiar</span>
          </>
        )}
      </button>
    </div>
  );
}
