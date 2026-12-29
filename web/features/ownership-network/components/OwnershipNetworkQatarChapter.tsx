import { AnnualChapterHead, AnnualDrift, AnnualFolio, AnnualPrint } from "@/features/annual";
import { ownershipOpening, ownershipQatarChapter } from "../data/ownership-network-content";

/**
 * Chapter 01: the trip as a scatter of prints on the table, the cheque that started it set
 * beside its caption. Prints stay print-sized: the trip photos on hand are small originals.
 */
export function OwnershipNetworkQatarChapter() {
  const { id, number, title, highlight, body, lead, prints, pullQuote } = ownershipQatarChapter;
  const [waterfront, heritage, rwanda] = prints;

  return (
    <section id={id} className="scroll-mt-20 overflow-hidden bg-[var(--annual-table)]">
      <div className="mx-auto max-w-[1320px] px-4 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-10 lg:pt-32">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div className="relative grid grid-cols-2 gap-5 sm:gap-6 lg:block lg:h-[620px]">
          <AnnualDrift distance={-40} className="col-span-2 mx-auto w-[78%] max-w-[380px] lg:absolute lg:left-[24%] lg:top-[6%] lg:z-[2] lg:mx-0 lg:w-[46%]">
            <AnnualPrint photo={lead} caption="Qatar · National Museum" tilt={-2} sizes="380px" aspect="aspect-[6/5]" />
          </AnnualDrift>
          <AnnualDrift distance={-90} className="lg:absolute lg:left-0 lg:top-[44%] lg:w-[30%]">
            <AnnualPrint photo={waterfront.photo} caption={waterfront.caption} tilt={3} sizes="(max-width: 1024px) 45vw, 240px" />
          </AnnualDrift>
          <AnnualDrift distance={-20} className="lg:absolute lg:right-[4%] lg:top-0 lg:w-[28%]">
            <AnnualPrint photo={heritage.photo} caption={heritage.caption} tilt={4} sizes="(max-width: 1024px) 45vw, 220px" aspect="aspect-square" />
          </AnnualDrift>
          <AnnualDrift distance={-70} className="col-span-2 mx-auto w-[60%] max-w-[260px] lg:absolute lg:bottom-0 lg:right-[10%] lg:mx-0 lg:w-[32%]">
            <AnnualPrint photo={rwanda.photo} caption={rwanda.caption} tilt={-3} sizes="260px" aspect="aspect-[4/3]" />
          </AnnualDrift>
        </div>

        <div className="min-w-0">
          <AnnualChapterHead title={title} highlight={highlight} />
          <p className="mt-6 max-w-[42ch] text-[17px] leading-[1.7] text-[var(--annual-ink-soft)] sm:text-[18px]">{body}</p>

          <figure className="mt-12 flex items-end gap-6">
            <div className="w-[46%] max-w-[220px] shrink-0">
              <AnnualPrint photo={pullQuote.photo} tilt={-2} sizes="220px" aspect="aspect-[6/5]" />
            </div>
            <figcaption
              className="max-w-[20ch] pb-3 text-[19px] leading-[1.25] tracking-[-0.015em] text-[var(--annual-ink)] sm:text-[22px]"
              style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
            >
              {pullQuote.caption}
            </figcaption>
          </figure>
        </div>
        </div>
        <AnnualFolio publication={ownershipOpening.masthead.title} chapter="Qatar & Rwanda" page={number} className="mt-20 lg:mt-28" />
      </div>
    </section>
  );
}
