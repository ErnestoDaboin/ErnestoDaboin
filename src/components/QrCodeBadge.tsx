"use client";

import { QRCodeSVG } from "qrcode.react";

interface QrCodeBadgeProps {
  url: string;
  label?: string;
  ariaLabel?: string;
}

export function QrCodeBadge({
  url,
  label = "Portafolio Web",
  ariaLabel = "Código QR del portafolio web",
}: QrCodeBadgeProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex shrink-0 flex-col items-center gap-1 rounded border border-slate-200 bg-white p-1.5 transition-colors hover:border-cyan-700/50"
      aria-label={ariaLabel}
    >
      <QRCodeSVG
        value={url}
        size={68}
        level="M"
        bgColor="#ffffff"
        fgColor="#0f172a"
      />
      <span className="text-[8.5px] font-medium tracking-wide text-slate-600 uppercase">
        {label}
      </span>
    </a>
  );
}
