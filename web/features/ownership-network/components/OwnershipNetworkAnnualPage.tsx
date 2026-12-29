import { AnnualChapterRail, AnnualOpeningSpread } from "@/features/annual";
import { ownershipContents, ownershipOpening, ownershipRail } from "../data/ownership-network-content";
import { OwnershipNetworkAllocationChapter } from "./OwnershipNetworkAllocationChapter";
import { OwnershipNetworkCarChapter } from "./OwnershipNetworkCarChapter";
import { OwnershipNetworkFaqSection } from "./OwnershipNetworkFaqSection";
import { OwnershipNetworkForewordSection } from "./OwnershipNetworkForewordSection";
import { OwnershipNetworkKenyaChapter } from "./OwnershipNetworkKenyaChapter";
import { OwnershipNetworkPrizeChapter } from "./OwnershipNetworkPrizeChapter";
import { OwnershipNetworkQatarChapter } from "./OwnershipNetworkQatarChapter";
import { OwnershipNetworkWelcomesField } from "./OwnershipNetworkWelcomesField";
import { OwnershipNetworkYourChapterSection } from "./OwnershipNetworkYourChapterSection";

/**
 * The Ownership Network as its own annual: opening spread and contents, the founder's
 * foreword, one chapter per reward, who it's for, and the application as the last chapter.
 */
export function OwnershipNetworkAnnualPage() {
  return (
    <div className="annual">
      <div id="opening">
        <AnnualOpeningSpread
          masthead={ownershipOpening.masthead}
          headline={
            <>
              This is what a network <span className="text-[var(--annual-orange)]">feels</span> like.
            </>
          }
          lede={ownershipOpening.lede}
          contents={ownershipContents}
          photo={ownershipOpening.photo}
          caption={ownershipOpening.caption}
          print={ownershipOpening.print}
        />
      </div>
      <AnnualChapterRail entries={ownershipRail} openingId="opening" />
      <OwnershipNetworkForewordSection />
      {/* the chapters climb: trips, stage, land, Kenya, then the car */}
      <OwnershipNetworkQatarChapter />
      <OwnershipNetworkPrizeChapter />
      <OwnershipNetworkAllocationChapter />
      <OwnershipNetworkKenyaChapter />
      <OwnershipNetworkCarChapter />
      <OwnershipNetworkWelcomesField />
      <OwnershipNetworkYourChapterSection />
      <OwnershipNetworkFaqSection />
    </div>
  );
}
