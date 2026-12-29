import { AnnualChapterHead, AnnualFolio, AnnualPrint } from "@/features/annual";
import { ownershipCarChapter, ownershipOpening } from "../data/ownership-network-content";

/** Chapter 05, the top of the climb: the network's biggest reward gets the biggest print on the table. */
export function OwnershipNetworkCarChapter() {
  const { id, number, title, highlight, body, photo, credits } = ownershipCarChapter;

  return (
    <section id={id} className="scroll-mt-20 bg-[var(--annual-table)]">
      <div className="mx-auto max-w-[1320px] px-4 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-10 lg:pt-32">
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <AnnualPrint photo={photo} sizes="(max-width: 1024px) 92vw, 720px" aspect="aspect-[4/3]" tilt={-1} />

          <div className="min-w-0">
            <AnnualChapterHead title={title} highlight={highlight} />
            <p className="mt-6 max-w-[42ch] text-[17px] leading-[1.7] text-[var(--annual-ink-soft)] sm:text-[18px]">{body}</p>
            <dl className="mt-10 border-t border-[var(--annual-ink)]">
              {credits.map((credit) => (
                <div key={credit.label} className="grid grid-cols-[8.5rem_minmax(0,1fr)] gap-4 border-b border-[var(--annual-rule)] py-3.5">
                  <dt className="annual-folio text-[11px] uppercase tracking-[0.18em] text-[var(--annual-mute)]">{credit.label}</dt>
                  <dd className="text-[16px] text-[var(--annual-ink)]" style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}>
                    {credit.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <AnnualFolio publication={ownershipOpening.masthead.title} chapter="The car" page={number} className="mt-20 lg:mt-28" />
      </div>
    </section>
  );
}
