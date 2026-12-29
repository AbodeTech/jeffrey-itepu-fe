import Image from "next/image";
import type { ReactNode } from "react";
import { AnnualContents, type AnnualContentsEntry } from "./AnnualContents";
import { AnnualDrift } from "./AnnualDrift";
import { AnnualMasthead } from "./AnnualMasthead";
import { AnnualPrint, type AnnualPhoto } from "./AnnualPrint";

type AnnualOpeningSpreadProps = {
  masthead: { title: string; edition: string };
  headline: ReactNode;
  lede: string;
  contents: readonly AnnualContentsEntry[];
  /** full-bleed photo on the right-hand page */
  photo: AnnualPhoto & { src: string };
  caption: { title: string; body: string; folio: string };
  /** loose print laid across the gutter */
  print?: { photo: AnnualPhoto; caption: string };
};

/**
 * The first viewport: the book lies open on the table. Left page carries the title and
 * contents (whose last row is the primary action); the right page is one full-bleed photo.
 */
export function AnnualOpeningSpread({ masthead, headline, lede, contents, photo, caption, print }: AnnualOpeningSpreadProps) {
  return (
    <section className="relative bg-[var(--annual-table)] px-3 pb-6 pt-[5.5rem] sm:px-6 sm:pb-8 sm:pt-24 lg:px-8 lg:pt-[5.75rem]">
      <div className="relative mx-auto grid max-w-[1480px] overflow-hidden rounded-[6px] bg-[var(--annual-page)] shadow-[0_30px_60px_-20px_rgba(16,37,54,0.28),0_2px_0_rgba(16,37,54,0.05)] lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-2 lg:overflow-visible">
        <div className="flex min-w-0 flex-col px-5 pb-8 pt-7 sm:px-10 sm:pb-10 sm:pt-10 lg:px-14 lg:pb-8 lg:pt-9 xl:pr-20">
          <AnnualMasthead title={masthead.title} edition={masthead.edition} />
          <h1
            className="mt-8 text-[clamp(2.75rem,5.4vw,4.75rem)] text-[var(--annual-ink)] sm:mt-10 lg:mt-8"
            style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
          >
            {headline}
          </h1>
          <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.55] text-[var(--annual-ink-soft)] sm:text-[17px] lg:mt-4">{lede}</p>
          <div className="mt-10 lg:mt-auto lg:pt-7">
            <AnnualContents entries={contents} />
          </div>
        </div>

        <div className="relative min-h-[420px] sm:min-h-[560px] lg:min-h-0 lg:overflow-hidden lg:rounded-r-[6px]">
          {print ? (
            // phones: the print is laid across the seam between the page and the photo
            <div className="absolute -top-5 right-4 z-[3] w-[116px] sm:-top-7 sm:right-8 sm:w-[160px] lg:hidden">
              <AnnualPrint photo={print.photo} caption={print.caption} tilt={4} sizes="168px" />
            </div>
          ) : null}
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
            style={photo.position ? { objectPosition: photo.position } : undefined}
          />
          <div
            aria-hidden
            className="absolute inset-0"
            style={{ background: "linear-gradient(180deg, rgba(16,37,54,0) 50%, rgba(16,37,54,0.82) 100%)" }}
          />
          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-6 text-white sm:inset-x-9 sm:bottom-8">
            <div className="max-w-[360px]">
              <p
                className="text-[26px] leading-[1.05] tracking-[-0.02em] sm:text-[30px]"
                style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
              >
                {caption.title}
              </p>
              <p className="mt-2 text-[13px] leading-[1.55] text-[#dfe8ee]">{caption.body}</p>
            </div>
            <span className="annual-folio shrink-0 text-[13px] text-white/85" style={{ fontFamily: "var(--font-agrandir)", fontWeight: 400 }}>
              {caption.folio}
            </span>
          </div>
        </div>

        {/* the gutter: where the two pages meet */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1/2 z-[2] hidden w-20 -translate-x-1/2 lg:block"
          style={{
            background:
              "linear-gradient(90deg, rgba(16,37,54,0) 0%, rgba(16,37,54,0.09) 46%, rgba(16,37,54,0.18) 50%, rgba(16,37,54,0.09) 54%, rgba(16,37,54,0) 100%)",
          }}
        />

        {print ? (
          <AnnualDrift distance={-90} className="absolute left-1/2 top-[22%] z-[3] hidden w-[clamp(180px,15vw,232px)] -translate-x-[18%] lg:block">
            <AnnualPrint photo={print.photo} caption={print.caption} tilt={-3} sizes="232px" />
          </AnnualDrift>
        ) : null}
      </div>
    </section>
  );
}
