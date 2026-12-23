"use client";

import { useRef } from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "article";
}

export function SpotlightCard({
  children,
  className = "",
  as = "div",
}: SpotlightCardProps) {
  const ref = useRef<HTMLElement>(null);

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    node.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  const sharedProps = {
    onPointerMove: handlePointerMove,
    className: `surface-card group relative overflow-hidden ${className}`,
  };

  const overlay = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:group-hover:opacity-100 print:hidden"
      style={{
        background:
          "radial-gradient(360px circle at var(--mx, 50%) var(--my, 0%), rgba(34, 211, 238, 0.085), transparent 65%)",
      }}
    />
  );

  if (as === "article") {
    return (
      <article ref={ref as React.RefObject<HTMLElement>} {...sharedProps}>
        {overlay}
        <div className="relative z-10 flex h-full flex-col">{children}</div>
      </article>
    );
  }

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} {...sharedProps}>
      {overlay}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
