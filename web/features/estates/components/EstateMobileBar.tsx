"use client";

import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ABODEFLEX_URL } from "../data/estates-content";
import { EstatePrice } from "./EstatePrice";

type EstateMobileBarProps = {
  name: string;
  fromPrice: string;
  /** id of the price card; the bar only appears once that card has scrolled away */
  watchId: string;
};

/** Phones: keeps the reserve action in reach after the price card leaves the screen. */
export function EstateMobileBar({ name, fromPrice, watchId }: EstateMobileBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const card = document.getElementById(watchId);
    if (!card) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(card);
    return () => observer.disconnect();
  }, [watchId]);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-[var(--estate-hairline)] bg-white/95 px-4 py-3 backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden",
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      )}
      aria-hidden={!visible}
    >
      <div className="mx-auto flex max-w-[640px] items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-[15px] text-[var(--estate-ink)]" style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}>
            {name}
          </p>
          <p className="estate-num text-[13px] text-[var(--estate-ink-soft)]">
            From <EstatePrice value={fromPrice} />
          </p>
        </div>
        <a
          href={ABODEFLEX_URL}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? undefined : -1}
          className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-[12px] bg-[var(--estate-blue)] px-4 text-[15px] text-[var(--estate-ink)]"
        >
          Reserve
          <ArrowUpRight aria-hidden className="h-4 w-4" strokeWidth={2} />
        </a>
      </div>
    </div>
  );
}
