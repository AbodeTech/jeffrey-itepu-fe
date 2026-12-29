"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type RailEntry = { id: string; number: string; title: string };

/**
 * The contents list, kept in hand: a slim tab on the left edge (xl+) that marks the chapter
 * being read and jumps to any other. Hidden while the opening spread is on screen.
 */
export function AnnualChapterRail({ entries, openingId }: { entries: readonly RailEntry[]; openingId: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const opening = document.getElementById(openingId);
    const sections = entries
      .map((entry) => document.getElementById(entry.id))
      .filter((el): el is HTMLElement => el !== null);

    // shown once most of the opening spread has scrolled away
    const syncVisible = () => {
      const bottom = opening ? opening.getBoundingClientRect().bottom : 0;
      setVisible(bottom < window.innerHeight * 0.35);
    };
    syncVisible();
    window.addEventListener("scroll", syncVisible, { passive: true });
    window.addEventListener("resize", syncVisible);

    const chapterObserver = new IntersectionObserver(
      (observed) => {
        const current = observed.filter((o) => o.isIntersecting).sort((x, y) => y.intersectionRatio - x.intersectionRatio)[0];
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] }
    );
    sections.forEach((section) => chapterObserver.observe(section));

    return () => {
      window.removeEventListener("scroll", syncVisible);
      window.removeEventListener("resize", syncVisible);
      chapterObserver.disconnect();
    };
  }, [entries, openingId]);

  return (
    <nav
      aria-label="Chapters"
      className={cn(
        "fixed left-5 top-1/2 z-40 hidden -translate-y-1/2 rounded-[14px] bg-white/95 p-1.5 shadow-[0_14px_34px_-12px_rgba(16,37,54,0.35)] backdrop-blur-sm transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] xl:block",
        visible ? "opacity-100" : "pointer-events-none -translate-x-3 opacity-0"
      )}
    >
      <ol className="flex flex-col gap-0.5">
        {entries.map((entry) => {
          const isActive = active === entry.id;
          return (
            <li key={entry.id}>
              <a
                href={`#${entry.id}`}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "group flex items-center gap-2 rounded-[10px] px-2.5 py-1.5 text-[12px] transition-colors",
                  isActive ? "bg-[var(--annual-ink)] text-white" : "text-[var(--annual-ink-soft)] hover:bg-[#eef3f6]"
                )}
              >
                <span className="annual-folio w-5 text-[11px]" style={{ fontFamily: "var(--font-agrandir)", fontWeight: 400 }}>
                  {entry.number}
                </span>
                <span
                  className={cn(
                    "overflow-hidden whitespace-nowrap transition-[max-width,opacity] duration-300",
                    isActive ? "max-w-[160px] opacity-100" : "max-w-0 opacity-0 group-hover:max-w-[160px] group-hover:opacity-100"
                  )}
                >
                  {entry.title}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
