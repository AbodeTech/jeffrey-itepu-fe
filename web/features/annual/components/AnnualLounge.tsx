import Image from "next/image";
import type { ReactNode } from "react";
import { AnnualDrift } from "./AnnualDrift";
import { AnnualPhotoPending } from "./AnnualPhotoPending";
import type { AnnualPhoto } from "./AnnualPrint";

export type AnnualFrame = { photo: AnnualPhoto; label: string };

type AnnualLoungeProps = {
  id?: string;
  /** the invitation card's contents */
  children: ReactNode;
  heading: ReactNode;
  /** five framed moments for the wall, hung salon style */
  frames: readonly [AnnualFrame, AnnualFrame, AnnualFrame, AnnualFrame, AnnualFrame];
};

function Frame({ frame, aspect, sizes }: { frame: AnnualFrame; aspect: string; sizes: string }) {
  return (
    <figure>
      <div className={`relative bg-[#f4f7f9] p-1.5 shadow-[0_30px_50px_-16px_rgba(0,0,0,0.6)] sm:p-2 ${aspect}`}>
        <div className="relative h-full w-full overflow-hidden">
          {frame.photo.src ? (
            <Image
              src={frame.photo.src}
              alt={frame.photo.alt}
              fill
              sizes={sizes}
              className="object-cover"
              style={frame.photo.position ? { objectPosition: frame.photo.position } : undefined}
            />
          ) : (
            <AnnualPhotoPending label={frame.photo.alt} tone="lounge" />
          )}
        </div>
      </div>
      <figcaption className="annual-folio mt-3 text-[11px] uppercase tracking-[0.16em] text-[var(--annual-lounge-soft)]">
        {frame.label}
      </figcaption>
    </figure>
  );
}

/**
 * The closing chapter: a softly lit members' lounge. A salon hang of real moments on the
 * wall, and in front of it the invitation card that holds the application.
 */
export function AnnualLounge({ id, children, heading, frames }: AnnualLoungeProps) {
  const [a, b, c, d, e] = frames;

  return (
    <section id={id} className="annual-lounge relative isolate scroll-mt-20 overflow-hidden bg-[var(--annual-lounge)] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 74% 30%, rgba(5,170,255,0.14), transparent 70%), radial-gradient(ellipse 40% 40% at 12% 95%, rgba(255,79,1,0.07), transparent 70%)",
        }}
      />
      <div className="mx-auto max-w-[1320px] px-4 pb-20 pt-20 sm:px-6 sm:pt-24 lg:px-10 lg:pb-28 lg:pt-28">
        {heading}
        <div className="mt-12 grid items-start gap-14 lg:mt-16 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-14">
          <div className="relative z-[2] rounded-[4px] bg-white p-2 text-[var(--annual-ink)] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.65)] lg:sticky lg:top-24">
            <div className="rounded-[2px] border border-[#d7e3eb] px-5 py-7 sm:px-8 sm:py-9">{children}</div>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-6 lg:gap-x-6 lg:gap-y-12">
            <AnnualDrift distance={-50} className="lg:col-span-3">
              <Frame frame={a} aspect="aspect-[4/5]" sizes="(max-width: 1024px) 45vw, 320px" />
            </AnnualDrift>
            <AnnualDrift distance={-20} className="lg:col-span-3 lg:mt-16">
              <Frame frame={b} aspect="aspect-[4/3]" sizes="(max-width: 1024px) 45vw, 340px" />
            </AnnualDrift>
            <AnnualDrift distance={-80} className="lg:col-span-2">
              <Frame frame={c} aspect="aspect-[3/4]" sizes="(max-width: 1024px) 45vw, 220px" />
            </AnnualDrift>
            <AnnualDrift distance={-40} className="lg:col-span-2 lg:mt-10">
              <Frame frame={d} aspect="aspect-[3/4]" sizes="(max-width: 1024px) 45vw, 220px" />
            </AnnualDrift>
            <AnnualDrift distance={-60} className="col-span-2 lg:col-span-2 lg:mt-20">
              <Frame frame={e} aspect="aspect-[4/3] lg:aspect-[3/4]" sizes="(max-width: 1024px) 90vw, 220px" />
            </AnnualDrift>
          </div>
        </div>
      </div>
    </section>
  );
}
