"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { AnnualChapterHead, AnnualFolio } from "@/features/annual";
import { cn } from "@/lib/utils";
import { ownershipNotes, ownershipOpening } from "../data/ownership-network-content";

/** The back matter: notes answering the questions people ask before they apply. */
export function OwnershipNetworkFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { title, intro, items } = ownershipNotes;

  return (
    <section id="notes" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-[1320px] px-4 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-10 lg:pt-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="min-w-0">
          <AnnualChapterHead title={title} />
          <p className="mt-6 max-w-[40ch] text-[17px] leading-[1.7] text-[var(--annual-ink-soft)]">{intro}</p>
        </div>

        <ol className="border-t border-[var(--annual-ink)]">
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `ownership-note-${index}`;

            return (
              <li key={item.question} className="border-b border-[var(--annual-rule)]">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="group grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 text-left"
                  >
                    <span
                      className="text-[18px] leading-[1.25] tracking-[-0.01em] text-[var(--annual-ink)] transition-colors group-hover:text-[var(--annual-blue-text)] sm:text-[21px]"
                      style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
                    >
                      {item.question}
                    </span>
                    <span
                      className={cn(
                        "flex h-9 w-9 items-center justify-center rounded-full border transition-[transform,background-color,border-color,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                        isOpen
                          ? "rotate-45 border-[var(--annual-ink)] bg-[var(--annual-ink)] text-white"
                          : "border-[var(--annual-rule)] text-[var(--annual-ink)]"
                      )}
                    >
                      <Plus aria-hidden className="h-4 w-4" strokeWidth={2} />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[60ch] pb-6 pr-12 text-[16px] leading-[1.7] text-[var(--annual-ink-soft)]">{item.answer}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        </div>
        <AnnualFolio publication={ownershipOpening.masthead.title} chapter="Notes" page="iii" className="mt-20 lg:mt-24" />
      </div>
    </section>
  );
}
