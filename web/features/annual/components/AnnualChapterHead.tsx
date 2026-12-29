import { cn } from "@/lib/utils";

type AnnualChapterHeadProps = {
  title: string;
  /** the one word or phrase set in orange, if any */
  highlight?: string;
  tone?: "page" | "lounge";
  className?: string;
};

/**
 * Chapter title at book-title scale. Numbering lives in the page-foot folio
 * (AnnualFolio), the way a printed annual carries it, never as a label over the title.
 */
export function AnnualChapterHead({ title, highlight, tone = "page", className }: AnnualChapterHeadProps) {
  const [before, after] = highlight ? title.split(highlight) : [title, ""];
  const titleTone = tone === "lounge" ? "text-white" : "text-[var(--annual-ink)]";

  return (
    <h2
      className={cn("text-[clamp(2.4rem,5.4vw,4.6rem)]", titleTone, className)}
      style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
    >
      {before}
      {highlight ? <span className="text-[var(--annual-orange)]">{highlight}</span> : null}
      {after}
    </h2>
  );
}
