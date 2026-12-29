import { cn } from "@/lib/utils";

type AnnualMastheadProps = {
  title: string;
  edition: string;
  className?: string;
};

/** The running head along the top of a page: publication name left, edition right, one ink rule. */
export function AnnualMasthead({ title, edition, className }: AnnualMastheadProps) {
  return (
    <div
      className={cn(
        "annual-folio flex items-baseline justify-between gap-4 border-b border-[var(--annual-ink)] pb-3 text-[10px] uppercase tracking-[0.24em] sm:text-[11px]",
        className
      )}
    >
      <span className="text-[var(--annual-blue-text)]">{title}</span>
      <span className="text-right text-[var(--annual-mute)]">{edition}</span>
    </div>
  );
}
