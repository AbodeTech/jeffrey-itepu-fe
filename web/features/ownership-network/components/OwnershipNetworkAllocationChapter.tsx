import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnnualChapterHead, AnnualDrift, AnnualFolio } from "@/features/annual";
import { ownershipAllocationChapter, ownershipOpening } from "../data/ownership-network-content";

/**
 * Chapter 03: allocation day opens on one photo run edge to edge across the spread; the
 * chapter's page is laid over its lower edge, with the way into each estate.
 */
export function OwnershipNetworkAllocationChapter() {
  const { id, number, title, highlight, body, photos, estates } = ownershipAllocationChapter;
  const [lead, trio, friends, bags, tent] = photos;

  return (
    <section id={id} className="scroll-mt-20 bg-[var(--annual-table)]">
      <div className="relative h-[68vw] max-h-[760px] min-h-[380px] w-full overflow-hidden">
        <Image
          src={lead.src!}
          alt={lead.alt}
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: lead.position }}
        />
        {/* the spread's gutter runs on through the plate */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-20 -translate-x-1/2 lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(16,37,54,0) 0%, rgba(16,37,54,0.12) 46%, rgba(16,37,54,0.22) 50%, rgba(16,37,54,0.12) 54%, rgba(16,37,54,0) 100%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-[1320px] px-4 pb-10 sm:px-6 lg:px-10">
        <div className="relative z-[2] -mt-28 grid gap-10 sm:-mt-40 lg:-mt-56 lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-14">
          <div className="min-w-0 self-start rounded-[6px] bg-white px-6 py-8 shadow-[0_30px_60px_-24px_rgba(16,37,54,0.35)] sm:px-10 sm:py-10">
            <AnnualChapterHead title={title} highlight={highlight} />
            <p className="mt-6 max-w-[42ch] text-[17px] leading-[1.7] text-[var(--annual-ink-soft)] sm:text-[18px]">{body}</p>

            <ul className="mt-10 border-t border-[var(--annual-ink)]">
              {estates.map((estate) => (
                <li key={estate.href} className="border-b border-[var(--annual-rule)]">
                  <Link href={estate.href} className="group flex items-center justify-between gap-4 py-4 text-[var(--annual-ink)]">
                    <span>
                      <span
                        className="block text-[24px] tracking-[-0.02em] transition-colors group-hover:text-[var(--annual-blue-text)] sm:text-[28px]"
                        style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
                      >
                        {estate.name}
                      </span>
                      <span className="mt-1 block text-[13px] text-[var(--annual-mute)]">{estate.note}</span>
                    </span>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--annual-ink)] transition-colors group-hover:border-[var(--annual-blue-text)] group-hover:bg-[var(--annual-blue-text)] group-hover:text-white">
                      <ArrowUpRight aria-hidden className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3 self-end sm:gap-4 lg:pt-64">
            <div className="relative col-span-2 aspect-[3/2] overflow-hidden rounded-[3px]">
              <Image src={trio.src!} alt={trio.alt} fill sizes="(max-width: 1024px) 100vw, 600px" className="object-cover" />
              <AnnualDrift distance={-40} className="absolute bottom-4 right-4 w-[38%] max-w-[220px]">
                <div className="bg-white p-2 shadow-[0_22px_40px_-12px_rgba(16,37,54,0.45)]" style={{ transform: "rotate(3deg)" }}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={tent.src!} alt={tent.alt} fill sizes="220px" className="object-cover" />
                  </div>
                </div>
              </AnnualDrift>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px]">
              <Image src={friends.src!} alt={friends.alt} fill sizes="(max-width: 1024px) 50vw, 300px" className="object-cover" style={{ objectPosition: friends.position }} />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[3px]">
              <Image src={bags.src!} alt={bags.alt} fill sizes="(max-width: 1024px) 50vw, 300px" className="object-cover" />
            </div>
          </div>
        </div>
        <AnnualFolio publication={ownershipOpening.masthead.title} chapter="Allocation day" page={number} className="mt-20 lg:mt-28" />
      </div>
    </section>
  );
}
