import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BadgeCheck, Check, MapPin } from "lucide-react";
import { ABODEFLEX_URL, type Estate } from "../data/estates-content";
import { EstateGallery } from "./EstateGallery";
import { EstateMobileBar } from "./EstateMobileBar";
import { EstatePrice } from "./EstatePrice";
import { EstatePriceCard } from "./EstatePriceCard";
import { EstateSection } from "./EstateSection";

const displayStyle = { fontFamily: "var(--font-agrandir)", fontWeight: 700 } as const;

/**
 * An estate as a property listing: gallery, facts, a sticky price card with a size picker,
 * then location, plots, documents and photos. Shared by /aviation-city and /camelot.
 */
export function EstatePage({ estate }: { estate: Estate }) {
  const { location, plots, documents, onSite, photos } = estate;

  return (
    <div className="estate bg-white pb-28 lg:pb-0">
      <div className="mx-auto max-w-[1320px] px-4 pt-20 sm:px-6 sm:pt-24 lg:px-10 lg:pt-[5.5rem]">
        <nav aria-label="Breadcrumb" className="text-[13px] text-[var(--estate-mute)]">
          <ol className="flex items-center gap-1.5">
            <li>Estates</li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-[var(--estate-ink-soft)]">
              {estate.name}
            </li>
          </ol>
        </nav>

        <header className="mt-2 flex flex-col gap-4 pb-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <h1 className="text-[clamp(2.25rem,4vw,3.25rem)] text-[var(--estate-ink)]" style={displayStyle}>
              {estate.name}
            </h1>
            <p className="mt-1 text-[17px] text-[var(--estate-orange-text)]" style={displayStyle}>
              {estate.tagline}
            </p>
            <p className="mt-1.5 flex items-start gap-2 text-[15px] text-[var(--estate-ink-soft)]">
              <MapPin aria-hidden className="mt-[3px] h-4 w-4 shrink-0 text-[var(--estate-blue-text)]" strokeWidth={1.75} />
              <span>{[estate.developer, estate.area, estate.near].filter(Boolean).join(" · ")}</span>
            </p>
          </div>
          <ul className="flex flex-wrap gap-2">
            {estate.chips.map((chip) => (
              <li key={chip} className="rounded-full border border-[var(--estate-rule)] px-3.5 py-1.5 text-[13px] text-[var(--estate-ink)]">
                {chip}
              </li>
            ))}
          </ul>
        </header>

        <EstateGallery photos={photos} />

        <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
          <aside className="lg:col-start-2 lg:row-start-1">
            <div id="estate-price-card" className="lg:sticky lg:top-24 lg:-mt-40">
              <EstatePriceCard estate={estate} />
            </div>
          </aside>

          <div className="min-w-0 space-y-16 pb-20 lg:col-start-1 lg:row-start-1 lg:pb-28">
            <div>
              <dl className="grid grid-cols-2 border-y border-[var(--estate-ink)] sm:grid-cols-4">
                {estate.facts.map((fact, index) => (
                  <div
                    key={fact.label}
                    className={`py-4 ${index % 2 === 1 ? "pl-4 sm:pl-0" : ""} ${index > 1 ? "border-t border-[var(--estate-hairline)] sm:border-t-0" : ""}`}
                  >
                    <dt className="text-[11px] uppercase tracking-[0.16em] text-[var(--estate-mute)]">{fact.label}</dt>
                    <dd className="estate-num mt-1 text-[19px] text-[var(--estate-ink)]" style={displayStyle}>
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 max-w-[62ch] text-[17px] leading-[1.65] text-[var(--estate-ink-soft)]">{estate.overview}</p>
              <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {estate.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-[var(--estate-ink)]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--estate-ink)] text-white">
                      <Check aria-hidden className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <EstateSection id="location" title="Location">
              <p className="max-w-[62ch] text-[16px] leading-[1.65] text-[var(--estate-ink-soft)]">{location.body}</p>
              <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
                {location.nearby.map((place, index) => (
                  <div key={`${place.label}-${index}`} className="flex items-baseline justify-between gap-4 border-b border-[var(--estate-hairline)] py-3">
                    <dt className="text-[15px] text-[var(--estate-ink)]">{place.label}</dt>
                    <dd className="estate-num text-[14px] text-[var(--estate-mute)]">{place.value}</dd>
                  </div>
                ))}
              </dl>
              <figure className="mt-8">
                <div className="relative aspect-[21/9] overflow-hidden rounded-[10px] bg-[var(--estate-wash)]">
                  <Image src={location.panorama.src} alt={location.panorama.alt} fill sizes="(max-width: 1024px) 100vw, 820px" className="object-cover" />
                </div>
                <figcaption className="mt-2 text-[13px] text-[var(--estate-mute)]">{location.panorama.caption}</figcaption>
              </figure>
            </EstateSection>

            <EstateSection id="plots" title="Plot sizes & pricing">
              <ul className="border-t border-[var(--estate-rule)] sm:hidden">
                {plots.rows.map((row, index) => (
                  <li key={`${row.size}-${index}`} className="flex items-baseline justify-between gap-4 border-b border-[var(--estate-hairline)] py-3.5">
                    <span>
                      <span className="estate-num block text-[20px] text-[var(--estate-ink)]" style={displayStyle}>
                        {row.size}
                      </span>
                      <span className="text-[13px] text-[var(--estate-ink-soft)]">{row.use}</span>
                    </span>
                    <span className="estate-num text-[16px] text-[var(--estate-ink)]" style={displayStyle}>
                      <EstatePrice value={row.price} />
                    </span>
                  </li>
                ))}
              </ul>
              <table className="hidden w-full border-collapse text-left sm:table">
                <caption className="sr-only">{`${estate.name} plot sizes, uses and prices`}</caption>
                <thead>
                  <tr className="border-b border-[var(--estate-rule)]">
                    {["Plot size", "Use", "Price"].map((heading) => (
                      <th key={heading} scope="col" className="py-2.5 pr-6 text-[11px] font-normal uppercase tracking-[0.16em] text-[var(--estate-mute)]">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {plots.rows.map((row, index) => (
                    <tr key={`${row.size}-${index}`} className="border-b border-[var(--estate-hairline)]">
                      <th scope="row" className="estate-num py-4 pr-6 text-[20px] text-[var(--estate-ink)]" style={displayStyle}>
                        {row.size}
                      </th>
                      <td className="py-4 pr-6 text-[15px] text-[var(--estate-ink-soft)]">{row.use}</td>
                      <td className="estate-num py-4 text-[17px] text-[var(--estate-ink)]" style={displayStyle}>
                        <EstatePrice value={row.price} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-4 text-[14px] text-[var(--estate-ink-soft)]">
                <span className="text-[var(--estate-ink)]">Payment plan:</span> {plots.paymentPlan}
              </p>
            </EstateSection>

            <EstateSection id="documents" title="Documents & certification">
              <p className="max-w-[62ch] text-[16px] leading-[1.65] text-[var(--estate-ink-soft)]">{documents.body}</p>
              <dl className="mt-6">
                {documents.items.map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-4 border-b border-[var(--estate-hairline)] py-3.5">
                    <dt className="flex items-center gap-3 text-[16px] text-[var(--estate-ink)]" style={displayStyle}>
                      <BadgeCheck aria-hidden className="h-5 w-5 shrink-0 text-[var(--estate-blue-text)]" strokeWidth={1.75} />
                      {item.label}
                    </dt>
                    <dd className="text-right text-[14px] text-[var(--estate-ink-soft)]">{item.value}</dd>
                  </div>
                ))}
              </dl>
              {documents.certifiedBy ? (
                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <span className="mr-1 text-[14px] text-[var(--estate-ink-soft)]">On the estate signage:</span>
                  {documents.certifiedBy.map((mark) => (
                    <span key={mark} className="rounded-full border border-[var(--estate-ink)] px-3.5 py-1.5 text-[13px] text-[var(--estate-ink)]">
                      {mark}
                    </span>
                  ))}
                </div>
              ) : null}
            </EstateSection>

            {onSite ? (
              <EstateSection id="on-site" title={onSite.title}>
                <p className="max-w-[62ch] text-[16px] leading-[1.65] text-[var(--estate-ink-soft)]">{onSite.body}</p>
                <div className="mt-6 grid grid-cols-3 gap-2">
                  {onSite.photos.map((photo, index) => (
                    <div key={photo.src} className={`relative overflow-hidden rounded-[8px] ${index === 0 ? "col-span-3 aspect-[16/9]" : "aspect-[4/5]"}`}>
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes={index === 0 ? "(max-width: 1024px) 100vw, 820px" : "(max-width: 1024px) 33vw, 270px"}
                        className="object-cover"
                        style={photo.position ? { objectPosition: photo.position } : undefined}
                      />
                    </div>
                  ))}
                </div>
              </EstateSection>
            ) : null}

            <EstateSection id="photos" title={`All photos (${photos.length})`}>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {photos.map((photo) => (
                  <figure key={photo.src}>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[8px] bg-[var(--estate-wash)]">
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, 270px"
                        className="object-cover"
                        style={photo.position ? { objectPosition: photo.position } : undefined}
                      />
                    </div>
                    <figcaption className="mt-1.5 text-[12px] text-[var(--estate-mute)]">{photo.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </EstateSection>
          </div>
        </div>
      </div>

      <section aria-labelledby="estate-close-title" className="bg-[var(--estate-wash)]">
        <div className="mx-auto max-w-[1320px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 id="estate-close-title" className="text-[clamp(2rem,3.6vw,2.9rem)] text-[var(--estate-ink)]" style={displayStyle}>
                Own a piece of {estate.name}.
              </h2>
              <p className="mt-3 max-w-[56ch] text-[16px] leading-[1.6] text-[var(--estate-ink-soft)]">
                Reserve your plot on AbodeFlex, or see the land for yourself first with a site inspection.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <a
                href={ABODEFLEX_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-[var(--estate-blue)] px-6 text-[16px] text-[var(--estate-ink)] transition-colors hover:bg-[var(--estate-blue-hover)]"
              >
                Reserve on AbodeFlex
                <ArrowUpRight aria-hidden className="h-[18px] w-[18px]" strokeWidth={2} />
              </a>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center justify-center rounded-[12px] border border-[var(--estate-ink)] bg-white px-6 text-[15px] text-[var(--estate-ink)] transition-colors hover:bg-[var(--estate-wash)]"
              >
                Book a site inspection
              </Link>
            </div>
          </div>
          <p className="mt-10 border-t border-[var(--estate-rule)] pt-5 text-[14px] text-[var(--estate-ink-soft)]">
            Selling property instead? Associates in the Abode Ownership Network are trained to sell estates like this one.{" "}
            <Link href="/ownership-network" className="inline-flex items-center gap-1 text-[var(--estate-ink)] underline underline-offset-4 hover:text-[var(--estate-blue-text)]">
              See the Ownership Network
              <ArrowRight aria-hidden className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </p>
        </div>
      </section>

      <EstateMobileBar name={estate.name} fromPrice={plots.rows[0].price} watchId="estate-price-card" />
    </div>
  );
}
