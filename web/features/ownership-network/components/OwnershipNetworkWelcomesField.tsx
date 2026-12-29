import { AnnualBlueField } from "@/features/annual";
import { ownershipWelcomes } from "../data/ownership-network-content";

/** Blue-field divider before the final chapter: who the network is for, members floating on Abode blue. */
export function OwnershipNetworkWelcomesField() {
  const { title, intro, items, note, quote, portraits } = ownershipWelcomes;

  return (
    <AnnualBlueField id="who-its-for" portraits={portraits} nextSurface="var(--annual-lounge)">
      <h2
        className="text-[clamp(2.6rem,6vw,5.4rem)] text-[var(--annual-ink)]"
        style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
      >
        {title}
      </h2>
      <p className="mt-8 text-[16px] text-[var(--annual-ink)]">{intro}</p>
      <ul className="mt-3 border-t border-[var(--annual-ink)]/30">
        {items.map((item) => (
          <li
            key={item}
            className="border-b border-[var(--annual-ink)]/30 py-3 text-[19px] leading-[1.25] tracking-[-0.01em] text-[var(--annual-ink)] sm:text-[22px]"
            style={{ fontFamily: "var(--font-agrandir)", fontWeight: 700 }}
          >
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.65] text-[var(--annual-ink)]">{note}</p>

      <figure className="mt-10 max-w-[520px] rounded-[24px] bg-white px-6 py-5 shadow-[0_18px_40px_-18px_rgba(4,52,86,0.55)]">
        <blockquote className="text-[17px] leading-[1.45] text-[var(--annual-ink)]">“{quote.text}”</blockquote>
        <figcaption className="mt-3 text-[13px] text-[var(--annual-ink-soft)]">
          <span className="text-[var(--annual-ink)]">{quote.name}</span> · {quote.role}
        </figcaption>
      </figure>
    </AnnualBlueField>
  );
}
