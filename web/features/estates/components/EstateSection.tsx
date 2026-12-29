import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EstateSectionProps = {
  id: string;
  title: string;
  children: ReactNode;
  className?: string;
};

/** One block of the listing's main column: an ink rule, the title, then its content. */
export function EstateSection({ id, title, children, className }: EstateSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("scroll-mt-28 border-t border-[var(--estate-ink)] pt-6", className)}>
      <h2
        id={`${id}-title`}
        className="text-[26px] text-[var(--estate-ink)] sm:text-[30px]"
        style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
      >
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}
