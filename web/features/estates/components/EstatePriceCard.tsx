"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useId, useState } from "react";
import { ABODEFLEX_URL, type Estate } from "../data/estates-content";
import { EstatePrice } from "./EstatePrice";

const sizeLabel = (size: string) => size.replace(/\s*sqm$/, "");

/** The price card: pick a plot size and the price, use and plan update in place. */
export function EstatePriceCard({ estate }: { estate: Estate }) {
  const { rows, paymentPlan, openCount } = estate.plots;
  const [selected, setSelected] = useState(0);
  const name = useId();
  const plot = rows[selected];

  return (
    <div className="rounded-[16px] border border-[var(--estate-hairline)] bg-white p-5 shadow-[0_24px_50px_-22px_rgba(16,37,54,0.32)]">
      <p className="text-[13px] text-[var(--estate-mute)]">{plot.size} plots from</p>
      {/* keyed so each new size settles in rather than snapping */}
      <p
        key={selected}
        className="estate-price-in estate-num mt-1 text-[34px] leading-none tracking-[-0.02em] text-[var(--estate-ink)]"
        style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
        aria-live="polite"
      >
        <EstatePrice value={plot.price} />
      </p>
      <p className="mt-2 text-[13px] text-[var(--estate-ink-soft)]">
        {plot.use} · {openCount}
      </p>

      <fieldset className="mt-4">
        <legend className="sr-only">Plot size</legend>
        <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${Math.min(rows.length, 5)}, minmax(0, 1fr))` }}>
          {rows.map((row, index) => (
            <label key={`${row.size}-${index}`} className="relative cursor-pointer">
              <input
                type="radio"
                name={name}
                value={index}
                checked={index === selected}
                onChange={() => setSelected(index)}
                className="peer sr-only"
              />
              <span className="estate-num flex h-10 items-center justify-center rounded-[10px] border border-[var(--estate-rule)] px-1 text-[13px] text-[var(--estate-ink)] transition-colors hover:border-[var(--estate-ink)] peer-checked:border-[var(--estate-ink)] peer-checked:bg-[var(--estate-ink)] peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--estate-blue-text)]">
                {sizeLabel(row.size)}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <a
        href={ABODEFLEX_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 flex h-12 items-center justify-center gap-2 rounded-[12px] bg-[var(--estate-blue)] text-[16px] text-[var(--estate-ink)] transition-colors hover:bg-[var(--estate-blue-hover)]"
      >
        Reserve on AbodeFlex
        <ArrowUpRight aria-hidden className="h-[18px] w-[18px]" strokeWidth={2} />
      </a>
      <Link
        href="/contact"
        className="mt-2 flex h-11 items-center justify-center rounded-[12px] border border-[var(--estate-rule)] text-[14px] text-[var(--estate-ink)] transition-colors hover:border-[var(--estate-ink)]"
      >
        Book a site inspection
      </Link>
      <p className="mt-3 border-t border-[var(--estate-hairline)] pt-3 text-[12px] leading-[1.5] text-[var(--estate-mute)]">
        Payment plan: {paymentPlan}. Purchases complete on abodeflex.ng.
      </p>
    </div>
  );
}
