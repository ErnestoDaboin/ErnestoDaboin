"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { FileText } from "lucide-react";
import brandIcon from "@/app/icon.svg";
import { useLanguage } from "@/components/LanguageProvider";
import { LanguageToggle } from "@/components/LanguageToggle";

export function SiteHeader() {
  const { locale, profile, copy } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [hoveredId, setHoveredId] = useState<string>("");
  const progressRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const links = useMemo(
    () => [
      { href: "#proyectos", label: copy.nav.projects },
      { href: "#experiencia", label: copy.nav.experience },
      { href: "#stack", label: copy.nav.stack },
      { href: "#formacion", label: copy.nav.education },
    ],
    [copy],
  );

  const targetId = hoveredId || activeId;

  useEffect(() => {
    let rafId = 0;

    function updateScroll() {
      rafId = 0;
      const y = window.scrollY;
      setScrolled(y > 12);

      const bar = progressRef.current;
      if (bar) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
        bar.style.transform = `scaleX(${progress})`;
      }
    }

    function onScroll() {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sectionIds = ["proyectos", "experiencia", "stack", "formacion"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      },
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function positionPill() {
      const pill = pillRef.current;
      if (!pill) return;

      const target = targetId ? itemRefs.current[targetId] : null;
      if (!target) {
        pill.style.opacity = "0";
        return;
      }

      pill.style.transform = `translate3d(${target.offsetLeft}px, 0, 0)`;
      pill.style.width = `${target.offsetWidth}px`;
      pill.style.opacity = "1";
    }

    positionPill();
    window.addEventListener("resize", positionPill, { passive: true });
    return () => window.removeEventListener("resize", positionPill);
  }, [targetId, locale]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        scrolled
          ? "border-zinc-800/80 bg-zinc-950/80 backdrop-blur-md"
          : "border-transparent bg-zinc-950/40 backdrop-blur-[2px]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-8">
        <a
          href="#inicio"
          aria-label={profile.shortName}
          className="group inline-flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight text-zinc-100 transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:text-cyan-300 active:scale-[0.97]"
        >
          <Image
            src={brandIcon}
            alt=""
            width={32}
            height={32}
            aria-hidden="true"
            priority
            className="h-8 w-8 rounded-lg shadow-sm transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
          />
          <span className="hidden sm:inline">{profile.shortName}</span>
        </a>

        <nav
          aria-label={copy.nav.ariaLabel}
          onPointerLeave={() => setHoveredId("")}
          className="relative hidden items-center gap-1 rounded-full border border-zinc-800/70 bg-zinc-900/40 p-1 md:flex"
        >
          {/* Shared-element sliding pill */}
          <span
            ref={pillRef}
            aria-hidden="true"
            style={{ opacity: 0, width: 0 }}
            className="pointer-events-none absolute top-1 bottom-1 left-0 rounded-full bg-zinc-800/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.09)] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] will-change-[transform,width]"
          />

          {links.map((link) => {
            const id = link.href.replace(/^#/, "");
            const isActive = activeId === id;
            const isHighlighted = targetId === id;

            return (
              <a
                key={link.href}
                href={link.href}
                ref={(node) => {
                  itemRefs.current[id] = node;
                }}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") {
                    setHoveredId(id);
                  }
                }}
                onFocus={() => setHoveredId(id)}
                onBlur={() => setHoveredId("")}
                aria-current={isActive ? "location" : undefined}
                className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] ${
                  isHighlighted
                    ? "text-zinc-50"
                    : "text-zinc-400 hover:text-zinc-100"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`h-1 w-1 rounded-full bg-cyan-400 transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                  }`}
                />
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <Link
            href="/cv"
            className="surface-card inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1.5 text-xs font-medium whitespace-nowrap text-cyan-200 transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-cyan-400/70 hover:bg-cyan-500/20 active:scale-[0.97] sm:gap-2 sm:px-3.5 sm:text-sm"
          >
            <FileText className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            <span>{copy.nav.cvButton}</span>
          </Link>
        </div>
      </div>

      {/* GPU-composited reading progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full overflow-hidden bg-transparent"
      >
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-cyan-500/80 via-cyan-300 to-sky-400"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </header>
  );
}
