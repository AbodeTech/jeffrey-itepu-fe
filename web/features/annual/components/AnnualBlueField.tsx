import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AnnualDrift } from "./AnnualDrift";

export type AnnualPortrait = {
  src: string;
  alt: string;
  tag: string;
  position?: string;
  /** lobe shape: tall capsule, circle, or wide capsule */
  shape: "tall" | "round" | "wide";
  /** dot colour on the tag */
  dot: "orange" | "ink" | "blue";
};

type AnnualBlueFieldProps = {
  id?: string;
  children: ReactNode;
  portraits: readonly [AnnualPortrait, AnnualPortrait, AnnualPortrait];
  /** surface colour of the section below, which rises into the field with a rounded top */
  nextSurface?: string;
};

const shapeClass: Record<AnnualPortrait["shape"], string> = {
  tall: "aspect-[5/7] rounded-[999px]",
  round: "aspect-square rounded-full",
  wide: "aspect-[2/1] rounded-[999px]",
};

const dotClass: Record<AnnualPortrait["dot"], string> = {
  orange: "bg-[var(--annual-orange)]",
  ink: "bg-[var(--annual-ink)]",
  blue: "bg-[var(--annual-blue)]",
};

function Portrait({ portrait, sizes, className }: { portrait: AnnualPortrait; sizes: string; className?: string }) {
  return (
    <figure className={cn("relative", className)}>
      <div className={cn("relative overflow-hidden shadow-[0_28px_50px_-18px_rgba(4,52,86,0.55)]", shapeClass[portrait.shape])}>
        <Image
          src={portrait.src}
          alt={portrait.alt}
          fill
          sizes={sizes}
          className="object-cover"
          style={portrait.position ? { objectPosition: portrait.position } : undefined}
        />
      </div>
      <figcaption className="absolute -bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3.5 text-[12px] text-[var(--annual-ink)] shadow-[0_10px_22px_-8px_rgba(4,52,86,0.45)] sm:text-[13px]">
        <span aria-hidden className={cn("h-5 w-5 rounded-full", dotClass[portrait.dot])} />
        {portrait.tag}
      </figcaption>
    </figure>
  );
}

/**
 * Chapter divider drenched in Abode blue. Members float on the field as rounded portraits;
 * the section below rises into it on a 48px radius. Small text on the field is ink, never white.
 */
export function AnnualBlueField({ id, children, portraits, nextSurface = "#ffffff" }: AnnualBlueFieldProps) {
  const [tall, round, wide] = portraits;

  return (
    <section id={id} className="relative scroll-mt-24 overflow-hidden bg-[var(--annual-blue)]">
      <div className="mx-auto grid max-w-[1320px] gap-14 px-4 pb-24 pt-20 sm:px-6 sm:pt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10 lg:px-10 lg:pb-32 lg:pt-28">
        <div className="min-w-0 self-center">{children}</div>

        <div className="relative grid grid-cols-2 gap-x-4 gap-y-10 lg:block lg:min-h-[620px]">
          <AnnualDrift distance={-70} className="lg:absolute lg:left-[2%] lg:top-0 lg:w-[44%]">
            <Portrait portrait={tall} sizes="(max-width: 1024px) 45vw, 280px" />
          </AnnualDrift>
          <AnnualDrift distance={-30} className="self-center lg:absolute lg:right-[2%] lg:top-[8%] lg:w-[40%]">
            <Portrait portrait={round} sizes="(max-width: 1024px) 45vw, 260px" />
          </AnnualDrift>
          <AnnualDrift distance={-110} className="col-span-2 lg:absolute lg:bottom-0 lg:right-0 lg:w-[72%]">
            <Portrait portrait={wide} sizes="(max-width: 1024px) 90vw, 460px" />
          </AnnualDrift>
        </div>
      </div>
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-12 rounded-t-[48px]" style={{ background: nextSurface }} />
    </section>
  );
}
