import Image from "next/image";
import { AnnualChapterHead, AnnualDrift, AnnualFolio, AnnualPrint } from "@/features/annual";
import { ownershipForeword, ownershipOpening } from "../data/ownership-network-content";

/** Foreword: the founder's letter on the left, what every member is given on the right. */
export function OwnershipNetworkForewordSection() {
  const { title, portrait, letter, signature, signatureRole, benefitsTitle, benefits } = ownershipForeword;

  return (
    <section id="foreword" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-[1320px] px-4 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-10 lg:pt-32">
        <div className="grid gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div className="relative min-w-0">
          <AnnualChapterHead title={title} />
          <div className="mt-8 max-w-[44ch] space-y-5 text-[17px] leading-[1.7] text-[var(--annual-ink-soft)] sm:text-[18px]">
            {letter.map((line, index) => (
              <p key={line} className={index === letter.length - 1 ? "text-[var(--annual-ink)]" : undefined}>
                {line}
              </p>
            ))}
          </div>

          <div className="mt-10 flex items-end gap-5">
            <div className="relative h-[150px] w-[112px] shrink-0 overflow-hidden rounded-b-[56px] rounded-t-[56px] bg-[var(--annual-table)] sm:h-[180px] sm:w-[134px]">
              <Image src={portrait.src} alt={portrait.alt} fill sizes="134px" className="object-cover object-top" />
            </div>
            <div className="pb-2">
              <p className="text-[52px] leading-none text-[var(--annual-ink)] sm:text-[68px]" style={{ fontFamily: "var(--font-photograph-signature)" }}>
                {signature}
              </p>
              <p className="mt-3 text-[13px] text-[var(--annual-mute)]">{signatureRole}</p>
            </div>
          </div>
        </div>

        <div className="min-w-0 lg:pt-2">
          <h3
            className="text-[22px] tracking-[-0.02em] text-[var(--annual-ink)] sm:text-[26px]"
            style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
          >
            {benefitsTitle}
          </h3>
          <ul className="mt-6 border-t border-[var(--annual-ink)]">
            {benefits.map((benefit, index) => (
              <li
                key={benefit.title}
                className="grid grid-cols-[84px_minmax(0,1fr)] items-center gap-5 border-b border-[var(--annual-rule)] py-5 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-8 sm:py-6"
              >
                <AnnualDrift distance={index % 2 === 0 ? -24 : -12}>
                  <AnnualPrint photo={benefit.photo} tilt={index % 2 === 0 ? -2.5 : 2} sizes="112px" aspect="aspect-square" />
                </AnnualDrift>
                <div>
                  <p
                    className="text-[19px] leading-[1.15] tracking-[-0.015em] text-[var(--annual-ink)] sm:text-[22px]"
                    style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
                  >
                    {benefit.title}
                  </p>
                  <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.6] text-[var(--annual-ink-soft)]">{benefit.description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        </div>
        <AnnualFolio publication={ownershipOpening.masthead.title} chapter="Foreword" page="i" className="mt-20 lg:mt-28" />
      </div>
    </section>
  );
}
