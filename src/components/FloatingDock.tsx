"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Briefcase,
  FileText,
  FolderGit2,
  GraduationCap,
  Home,
  Layers,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";

interface FloatingDockProps {
  githubUrl: string;
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

const SECTION_IDS = [
  "inicio",
  "proyectos",
  "experiencia",
  "stack",
  "formacion",
] as const;

const INFLUENCE_RADIUS = 130;
const MAX_SCALE_BOOST = 0.42;
const MAX_LIFT_PX = 10;

export function FloatingDock({ githubUrl }: FloatingDockProps) {
  const { copy } = useLanguage();
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>("inicio");
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const rafRef = useRef<number>(0);

  const sectionItems = useMemo(
    () => [
      { id: "inicio", href: "#inicio", label: copy.nav.home, Icon: Home },
      {
        id: "proyectos",
        href: "#proyectos",
        label: copy.nav.projects,
        Icon: FolderGit2,
      },
      {
        id: "experiencia",
        href: "#experiencia",
        label: copy.nav.experience,
        Icon: Briefcase,
      },
      { id: "stack", href: "#stack", label: copy.nav.stack, Icon: Layers },
      {
        id: "formacion",
        href: "#formacion",
        label: copy.nav.education,
        Icon: GraduationCap,
      },
    ],
    [copy],
  );

  useEffect(() => {
    let scrollRaf = 0;

    function updateVisibility() {
      scrollRaf = 0;
      setVisible(window.scrollY > 140);
    }

    function onScroll() {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(updateVisibility);
      }
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visibleEntries[0]?.target.id) {
          setActiveId(visibleEntries[0].target.id);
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

  function applyMagnification(pointerX: number) {
    for (const node of itemRefs.current) {
      if (!node) continue;
      const rect = node.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const distance = Math.abs(pointerX - centerX);

      let factor = 0;
      if (distance < INFLUENCE_RADIUS) {
        factor = (Math.cos((distance / INFLUENCE_RADIUS) * Math.PI) + 1) / 2;
      }

      const scale = 1 + MAX_SCALE_BOOST * factor;
      const liftY = -MAX_LIFT_PX * factor;

      node.style.transition = "transform 70ms cubic-bezier(0.23, 1, 0.32, 1)";
      node.style.transform = `translate3d(0, ${liftY}px, 0) scale(${scale})`;
    }
  }

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const x = event.clientX;
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = 0;
      applyMagnification(x);
    });
  }

  function handlePointerLeave() {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    for (const node of itemRefs.current) {
      if (!node) continue;
      node.style.transition = "transform 280ms cubic-bezier(0.23, 1, 0.32, 1)";
      node.style.transform = "translate3d(0, 0, 0) scale(1)";
    }
  }

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const tooltipClass =
    "pointer-events-none absolute -top-12 left-1/2 z-30 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md border border-zinc-700/80 bg-zinc-900/95 px-2.5 py-1 text-[11px] font-medium text-zinc-100 opacity-0 shadow-lg blur-[2px] backdrop-blur-md transition-all duration-180 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-y-0 group-hover:opacity-100 group-hover:blur-[0px] group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:blur-[0px]";

  return (
    <nav
      aria-label={copy.nav.dockAriaLabel}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`fixed bottom-5 left-1/2 z-40 hidden -translate-x-1/2 items-end gap-1.5 rounded-2xl border border-zinc-800/90 bg-zinc-900/75 px-2.5 py-2 shadow-2xl shadow-black/50 backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] md:flex print:hidden surface-card ${
        visible
          ? "translate-y-0 opacity-100 blur-[0px]"
          : "pointer-events-none translate-y-6 opacity-0 blur-[6px]"
      }`}
    >
      {sectionItems.map((item, idx) => {
        const isActive = activeId === item.id;
        const Icon = item.Icon;

        return (
          <div
            key={item.id}
            className="group relative flex flex-col items-center"
          >
            <span className={tooltipClass}>{item.label}</span>
            <a
              href={item.href}
              aria-label={item.label}
              aria-current={isActive ? "location" : undefined}
              ref={(node) => {
                itemRefs.current[idx] = node;
              }}
              className={`relative z-10 flex h-10 w-10 origin-bottom items-center justify-center rounded-xl border transition-colors duration-150 will-change-transform hover:z-20 ${
                isActive
                  ? "border-cyan-500/35 bg-cyan-500/12 text-cyan-300"
                  : "border-zinc-800/70 bg-zinc-950/60 text-zinc-300 hover:border-zinc-700 hover:text-zinc-50"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-cyan-400 transition-all duration-200 ${
                isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
              }`}
            />
          </div>
        );
      })}

      <span
        aria-hidden="true"
        className="mx-1 h-6 w-px self-center bg-zinc-800"
      />

      <div className="group relative flex flex-col items-center">
        <span className={tooltipClass}>{copy.nav.cvButton}</span>
        <Link
          href="/cv"
          aria-label={copy.nav.cvButton}
          ref={(node) => {
            itemRefs.current[sectionItems.length] = node;
          }}
          className="relative z-10 flex h-10 w-10 origin-bottom items-center justify-center rounded-xl border border-cyan-500/40 bg-cyan-500/15 text-cyan-200 transition-colors duration-150 will-change-transform hover:z-20 hover:border-cyan-400/70 hover:bg-cyan-500/25"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      <div className="group relative flex flex-col items-center">
        <span className={tooltipClass}>GitHub</span>
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          ref={(node) => {
            itemRefs.current[sectionItems.length + 1] = node;
          }}
          className="relative z-10 flex h-10 w-10 origin-bottom items-center justify-center rounded-xl border border-zinc-800/70 bg-zinc-950/60 text-zinc-300 transition-colors duration-150 will-change-transform hover:z-20 hover:border-zinc-700 hover:text-zinc-50"
        >
          <GitHubIcon className="h-4 w-4" />
        </a>
      </div>
    </nav>
  );
}
