"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Maximize2, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface PortraitLightboxProps {
  src: StaticImageData;
  alt: string;
  caption: string;
  subcaption: string;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function PortraitLightbox({
  src,
  alt,
  caption,
  subcaption,
}: PortraitLightboxProps) {
  const { copy } = useLanguage();
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const thumbRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const modalCardRef = useRef<HTMLDivElement>(null);
  const originRectRef = useRef<DOMRect | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const closingRef = useRef(false);

  const restoreFocusToThumb = useCallback(() => {
    window.requestAnimationFrame(() => {
      thumbRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const handleOpen = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    const thumb = thumbRef.current;
    if (thumb) {
      originRectRef.current = thumb.getBoundingClientRect();
    }
    closingRef.current = false;
    setClosing(false);
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    if (closingRef.current) return;

    if (prefersReducedMotion()) {
      closingRef.current = false;
      setOpen(false);
      setClosing(false);
      restoreFocusToThumb();
      return;
    }

    closingRef.current = true;
    setClosing(true);

    const card = modalCardRef.current;
    const thumb = thumbRef.current;

    if (card && thumb) {
      const origin = thumb.getBoundingClientRect();
      const current = card.getBoundingClientRect();

      if (current.width > 0 && current.height > 0) {
        const dx =
          origin.left + origin.width / 2 - (current.left + current.width / 2);
        const dy =
          origin.top + origin.height / 2 - (current.top + current.height / 2);
        const sx = origin.width / current.width;
        const sy = origin.height / current.height;

        card.style.transition =
          "transform 260ms cubic-bezier(0.23, 1, 0.32, 1), filter 220ms cubic-bezier(0.23, 1, 0.32, 1), opacity 220ms cubic-bezier(0.23, 1, 0.32, 1)";
        card.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
        card.style.filter = "blur(3px)";
        card.style.opacity = "0.2";
      }
    }

    closeTimerRef.current = window.setTimeout(() => {
      closingRef.current = false;
      setOpen(false);
      setClosing(false);
      closeTimerRef.current = null;
      restoreFocusToThumb();
    }, 260);
  }, [restoreFocusToThumb]);

  useEffect(() => {
    if (!open) return;

    const card = modalCardRef.current;
    const origin = originRectRef.current;

    if (card && origin && !prefersReducedMotion()) {
      const target = card.getBoundingClientRect();
      if (target.width > 0 && target.height > 0) {
        const dx =
          origin.left + origin.width / 2 - (target.left + target.width / 2);
        const dy =
          origin.top + origin.height / 2 - (target.top + target.height / 2);
        const sx = origin.width / target.width;
        const sy = origin.height / target.height;

        card.style.transition = "none";
        card.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
        card.style.filter = "blur(3px)";
        card.style.opacity = "0.9";

        void card.offsetWidth;

        card.style.transition =
          "transform 360ms cubic-bezier(0.23, 1, 0.32, 1), filter 320ms cubic-bezier(0.23, 1, 0.32, 1), opacity 240ms cubic-bezier(0.23, 1, 0.32, 1)";
        card.style.transform = "translate3d(0, 0, 0) scale(1, 1)";
        card.style.filter = "blur(0px)";
        card.style.opacity = "1";
      }
    }

    const dialogEl = dialogRef.current;
    const inertedSiblings: HTMLElement[] = [];
    for (const child of Array.from(document.body.children)) {
      if (
        child instanceof HTMLElement &&
        child !== dialogEl &&
        child.tagName !== "SCRIPT" &&
        !child.inert
      ) {
        child.inert = true;
        inertedSiblings.push(child);
      }
    }

    closeBtnRef.current?.focus({ preventScroll: true });

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        handleClose();
        return;
      }

      if (event.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusables = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (event.shiftKey) {
          if (!active || !dialog.contains(active) || active === first) {
            event.preventDefault();
            last.focus({ preventScroll: true });
          }
        } else if (!active || !dialog.contains(active) || active === last) {
          event.preventDefault();
          first.focus({ preventScroll: true });
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);

    return () => {
      for (const sibling of inertedSiblings) {
        sibling.inert = false;
      }
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, handleClose]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  return (
    <>
      <button
        ref={thumbRef}
        type="button"
        onClick={handleOpen}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`${copy.hero.zoomAriaPrefix} ${alt}`}
        style={{ animationDelay: "120ms" }}
        className="hero-enter surface-card group relative h-28 w-28 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-zinc-800/90 bg-zinc-900/70 p-1.5 shadow-2xl ring-1 ring-cyan-500/20 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-cyan-500/40 hover:ring-cyan-400/35 active:scale-[0.97] sm:h-40 sm:w-40 lg:h-56 lg:w-56"
      >
        <div className="relative h-full w-full overflow-hidden rounded-xl">
          <Image
            src={src}
            alt={alt}
            priority
            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:scale-[1.04]"
          />
          <span
            aria-hidden="true"
            className="absolute right-2 bottom-2 inline-flex h-7 w-7 translate-y-1 items-center justify-center rounded-lg border border-white/15 bg-zinc-950/65 text-zinc-100 opacity-0 backdrop-blur-md transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-90"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>

      {open &&
        createPortal(
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${copy.hero.lightboxDialogPrefix} ${alt}`}
            onClick={handleClose}
            className={`fixed inset-0 z-50 flex flex-col items-center justify-center p-4 sm:p-6 ${
              closing
                ? "bg-zinc-950/0 opacity-0 backdrop-blur-none transition-[background-color,opacity,backdrop-filter] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)]"
                : "backdrop-blur-in bg-zinc-950/75 opacity-100 backdrop-blur-lg"
            }`}
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleClose}
              aria-label={copy.hero.closeLightboxAria}
              className={`surface-card fixed top-4 right-4 z-50 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-700/80 bg-zinc-900/80 text-zinc-100 backdrop-blur-md transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-cyan-400/50 hover:text-cyan-200 active:scale-[0.95] sm:top-6 sm:right-6 ${
                closing ? "scale-90 opacity-0" : "scale-100 opacity-100"
              }`}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div
              onClick={(event) => event.stopPropagation()}
              className="flex w-full max-w-sm flex-col items-center gap-4"
            >
              <div
                ref={modalCardRef}
                className="surface-card aspect-square w-full overflow-hidden rounded-3xl border border-zinc-700/80 bg-zinc-900 p-2 shadow-2xl shadow-black/70 ring-1 ring-cyan-500/20 will-change-[transform,filter,opacity]"
              >
                <div className="h-full w-full overflow-hidden rounded-2xl">
                  <Image
                    src={src}
                    alt={alt}
                    priority
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div
                className={`text-center transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                  closing
                    ? "translate-y-2 opacity-0 blur-[3px]"
                    : "blur-crossfade translate-y-0 opacity-100"
                }`}
              >
                <p className="text-base font-semibold tracking-tight text-zinc-50">
                  {caption}
                </p>
                <p className="mt-0.5 font-mono text-xs text-cyan-300">
                  {subcaption}
                </p>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
