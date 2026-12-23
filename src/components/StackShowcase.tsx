"use client";

import { useEffect, useRef, useState } from "react";
import { Database, Layers, Server, Sparkles } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { SpotlightCard } from "@/components/SpotlightCard";
import type { SkillCategory, SkillCategoryId } from "@/data/profile";

const skillIcons: Record<SkillCategoryId, typeof Server> = {
  backend: Server,
  frontend: Layers,
  data: Database,
  ai: Sparkles,
};

interface StackShowcaseProps {
  categories: ReadonlyArray<SkillCategory>;
}

type TabKey = "all" | SkillCategoryId;

export function StackShowcase({ categories }: StackShowcaseProps) {
  const { locale, copy } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabKey>("all");
  const tablistRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const tabs: ReadonlyArray<{ id: TabKey; label: string }> = [
    { id: "all", label: copy.stack.allTab },
    ...categories.map((cat) => ({
      id: cat.id as TabKey,
      label: copy.stack.shortLabels[cat.id],
    })),
  ];

  const visibleCategories =
    activeTab === "all"
      ? categories
      : categories.filter((category) => category.id === activeTab);

  useEffect(() => {
    function movePill() {
      const pill = pillRef.current;
      const target = tabRefs.current[activeTab];
      if (!pill || !target) return;

      pill.style.transform = `translate3d(${target.offsetLeft}px, ${target.offsetTop}px, 0)`;
      pill.style.width = `${target.offsetWidth}px`;
      pill.style.height = `${target.offsetHeight}px`;
      pill.style.opacity = "1";
    }

    movePill();

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined" && tablistRef.current) {
      observer = new ResizeObserver(movePill);
      observer.observe(tablistRef.current);
    }

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) movePill();
    });

    window.addEventListener("resize", movePill, { passive: true });
    return () => {
      cancelled = true;
      observer?.disconnect();
      window.removeEventListener("resize", movePill);
    };
  }, [activeTab, locale]);

  function handleTabKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) {
    let nextIndex = -1;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      const nextTab = tabs[nextIndex];
      setActiveTab(nextTab.id);
      tabRefs.current[nextTab.id]?.focus();
    }
  }

  const panelId = "stack-tabpanel";
  const activeTabDomId = `stack-tab-${activeTab}`;

  return (
    <div>
      {/* Shared-element sliding filter tabs */}
      <div
        ref={tablistRef}
        role="tablist"
        aria-label={copy.stack.filterAriaLabel}
        className="surface-card relative mb-6 inline-flex max-w-full flex-wrap items-center gap-1 rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-1"
      >
        <span
          ref={pillRef}
          aria-hidden="true"
          style={{ opacity: 0, width: 0, height: 0 }}
          className="pointer-events-none absolute top-0 left-0 rounded-lg border border-cyan-500/35 bg-cyan-500/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[transform,width,height,opacity] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] will-change-[transform,width,height]"
        />

        {tabs.map((tab, index) => {
          const isSelected = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`stack-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              ref={(node) => {
                tabRefs.current[tab.id] = node;
              }}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`relative z-10 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] sm:px-3.5 ${
                isSelected
                  ? "text-cyan-200"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Blur-crossfade panel */}
      <div
        key={`${locale}-${activeTab}`}
        id={panelId}
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={activeTabDomId}
        className={`blur-crossfade grid gap-5 rounded-xl ${
          activeTab === "all" ? "sm:grid-cols-2" : "max-w-2xl sm:grid-cols-1"
        }`}
      >
        {visibleCategories.map((category) => {
          const Icon = skillIcons[category.id];
          return (
            <SpotlightCard
              key={category.id}
              className="h-full rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-6 transition-colors duration-200 hover:border-cyan-500/30 hover:bg-zinc-900/60"
            >
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/25 bg-cyan-500/10 text-cyan-300">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="text-base font-semibold text-zinc-100">
                  {category.title}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-zinc-800 bg-zinc-950/75 px-3 py-1.5 font-mono text-xs text-zinc-200 transition-colors duration-150 hover:border-zinc-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          );
        })}
      </div>
    </div>
  );
}
