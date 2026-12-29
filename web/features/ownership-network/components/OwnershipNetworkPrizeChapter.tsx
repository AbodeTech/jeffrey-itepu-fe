import Image from "next/image";
import { AnnualChapterHead, AnnualFolio, AnnualPhotoPending, type AnnualPhoto } from "@/features/annual";
import { cn } from "@/lib/utils";
import { ownershipOpening, ownershipPrizeChapter } from "../data/ownership-network-content";

function Plate({ photo, className, sizes }: { photo: AnnualPhoto; className?: string; sizes: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-[3px] bg-[var(--annual-table)]", className)}>
      {photo.src ? (
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <AnnualPhotoPending label={photo.alt} />
      )}
    </div>
  );
}

/** Chapter 02: an event-coverage spread, photos edge to edge with a member's words set large. */
export function OwnershipNetworkPrizeChapter() {
  const { id, number, title, highlight, body, photos, quote } = ownershipPrizeChapter;
  const [crowd, certified, winners, solo] = photos;

  return (
    <section id={id} className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-[1320px] px-4 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-10 lg:pt-32">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <AnnualChapterHead title={title} highlight={highlight} />
          <p className="max-w-[42ch] text-[17px] leading-[1.7] text-[var(--annual-ink-soft)] sm:text-[18px] lg:pb-2">{body}</p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-12 lg:grid-rows-[260px_260px]">
          <Plate photo={crowd} sizes="(max-width: 1024px) 100vw, 640px" className="col-span-2 aspect-[16/10] lg:col-span-7 lg:row-span-2 lg:aspect-auto" />
          <Plate photo={certified} sizes="(max-width: 1024px) 50vw, 300px" className="aspect-square lg:col-span-3 lg:aspect-auto" />
          <Plate photo={solo} sizes="(max-width: 1024px) 50vw, 200px" className="aspect-square lg:col-span-2 lg:aspect-auto" />
          <Plate photo={winners} sizes="(max-width: 1024px) 100vw, 520px" className="col-span-2 aspect-[16/9] lg:col-span-5 lg:aspect-auto" />
        </div>

        <figure className="mx-auto mt-16 max-w-[900px] lg:mt-24">
          <blockquote
            className="text-[clamp(1.7rem,3.4vw,2.9rem)] leading-[1.12] tracking-[-0.025em] text-[var(--annual-ink)]"
            style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700, textWrap: "balance" }}
          >
            <span aria-hidden className="text-[var(--annual-orange)]">“</span>
            {quote.text}
            <span aria-hidden className="text-[var(--annual-orange)]">”</span>
          </blockquote>
          <figcaption className="mt-5 text-[14px] text-[var(--annual-ink-soft)]">
            <span className="text-[var(--annual-ink)]">{quote.name}</span> · {quote.role}
          </figcaption>
        </figure>
        <AnnualFolio publication={ownershipOpening.masthead.title} chapter="Prize nights" page={number} className="mt-20 lg:mt-28" />
      </div>
    </section>
  );
}
