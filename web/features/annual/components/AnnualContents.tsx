import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type AnnualContentsEntry = {
  id: string;
  number: string;
  title: string;
  note: string;
  href: string;
  /** the entry that is the page's primary action */
  action?: boolean;
};

/** The contents page: each row jumps to its chapter; the action row is the page's main call. */
export function AnnualContents({ entries, className }: { entries: readonly AnnualContentsEntry[]; className?: string }) {
  return (
    <nav aria-label="Chapters" className={cn("border-t border-[var(--annual-rule)]", className)}>
      <ol>
        {entries.map((entry) => (
          <li key={entry.id} className="border-b border-[#e6ecf0]">
            <Link
              href={entry.href}
              className={cn(
                "group grid grid-cols-[2.25rem_minmax(0,1fr)_auto] items-center gap-3 py-2.5 transition-colors sm:py-3 lg:py-2.5",
                entry.action ? "text-[var(--annual-blue-text)]" : "text-[var(--annual-ink)] hover:text-[var(--annual-blue-text)]"
              )}
            >
              <span
                className="annual-folio text-[12px] text-[var(--annual-mute)]"
                style={{ fontFamily: "var(--font-agrandir)", fontWeight: 400 }}
              >
                {entry.number}
              </span>
              <span
                className="text-[17px] tracking-[-0.01em] sm:text-[19px]"
                style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
              >
                {entry.title}
              </span>
              {entry.action ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--annual-ink)] px-3.5 py-1.5 text-[12px] text-white transition-colors group-hover:bg-[var(--annual-blue-text)]">
                  {entry.note}
                  <ArrowRight aria-hidden className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
              ) : (
                <span className="text-right text-[12px] text-[var(--annual-mute)]">{entry.note}</span>
              )}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
