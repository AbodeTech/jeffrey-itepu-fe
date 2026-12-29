import { Suspense } from "react";
import { RegistrationForm } from "@/components/registration-form";
import { AnnualChapterHead, AnnualLounge } from "@/features/annual";
import { ownershipYourChapter } from "../data/ownership-network-content";

/** Chapter 06, the close: the members' lounge, with the application on the invitation card. */
export function OwnershipNetworkYourChapterSection() {
  const { title, highlight, cardTitle, cardBody, frames } = ownershipYourChapter;

  return (
    <AnnualLounge
      id="apply"
      frames={frames}
      heading={<AnnualChapterHead title={title} highlight={highlight} tone="lounge" />}
    >
      <h3
        className="text-[26px] tracking-[-0.02em] text-[var(--annual-ink)] sm:text-[30px]"
        style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
      >
        {cardTitle}
      </h3>
      <p className="mt-3 text-[15px] leading-[1.6] text-[var(--annual-ink-soft)]">{cardBody}</p>
      <div className="mt-7">
        <Suspense fallback={<p className="text-[14px] text-[var(--annual-mute)]">Loading the application…</p>}>
          <RegistrationForm variant="ownership-network" embedded />
        </Suspense>
      </div>
    </AnnualLounge>
  );
}
