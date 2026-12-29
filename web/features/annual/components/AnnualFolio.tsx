import { cn } from "@/lib/utils";

type AnnualFolioProps = {
  /** running foot on the left: the publication, then the chapter */
  publication: string;
  chapter: string;
  /** page number on the right, e.g. "01" or "i" */
  page: string;
  className?: string;
};

/** The page foot of every chapter: running title and chapter on the left, folio on the right. */
export function AnnualFolio({ publication, chapter, page, className }: AnnualFolioProps) {
  return (
    <div
      className={cn(
        "annual-folio flex items-baseline justify-between gap-6 border-t border-[var(--annual-rule)] pt-4 text-[11px] uppercase tracking-[0.2em] text-[var(--annual-mute)]",
        className
      )}
    >
      <span>
        {publication} <span aria-hidden>·</span> {chapter}
      </span>
      <span className="shrink-0 whitespace-nowrap text-[13px] normal-case tracking-normal text-[var(--annual-ink-soft)]" style={{ fontFamily: "var(--font-agrandir)", fontWeight: 400 }}>
        p. {page}
      </span>
    </div>
  );
}
