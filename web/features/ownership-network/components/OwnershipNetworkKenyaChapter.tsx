import { AnnualChapterHead, AnnualDrift, AnnualFolio, AnnualPrint } from "@/features/annual";
import { cn } from "@/lib/utils";
import { ownershipKenyaChapter, ownershipOpening } from "../data/ownership-network-content";

const fanPlacement = [
  "lg:absolute lg:left-0 lg:top-6 lg:w-[44%]",
  "lg:absolute lg:left-[30%] lg:top-0 lg:z-[2] lg:w-[42%]",
  "lg:absolute lg:right-0 lg:top-24 lg:w-[38%]",
];

/** Chapter 04: a fan of trip prints dealt across the page. */
export function OwnershipNetworkKenyaChapter() {
  const { id, number, title, highlight, body, prints } = ownershipKenyaChapter;

  return (
    <section id={id} className="scroll-mt-20 overflow-hidden bg-white">
      <div className="mx-auto max-w-[1320px] px-4 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-10 lg:pt-32">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="min-w-0">
            <AnnualChapterHead title={title} highlight={highlight} />
            <p className="mt-6 max-w-[42ch] text-[17px] leading-[1.7] text-[var(--annual-ink-soft)] sm:text-[18px]">{body}</p>
          </div>

          <div className="relative grid grid-cols-2 gap-5 sm:grid-cols-3 lg:block lg:min-h-[520px]">
            {prints.map((print, index) => (
              <AnnualDrift key={print.caption} distance={[-40, -90, -60][index]} className={cn(fanPlacement[index], index === 2 && "col-span-2 sm:col-span-1")}>
                <AnnualPrint photo={print.photo} caption={print.caption} tilt={print.tilt} sizes="(max-width: 1024px) 45vw, 300px" />
              </AnnualDrift>
            ))}
          </div>
        </div>
        <AnnualFolio publication={ownershipOpening.masthead.title} chapter="Kenya" page={number} className="mt-20 lg:mt-28" />
      </div>
    </section>
  );
}
