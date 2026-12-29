import Image from "next/image";
import { Images } from "lucide-react";
import { cn } from "@/lib/utils";
import type { EstatePhoto } from "../data/estates-content";

/** Header gallery: a large lead aerial with four tiles beside it; the lead tile links to the full set. */
export function EstateGallery({ photos }: { photos: readonly EstatePhoto[] }) {
  const tiles = photos.slice(0, 5);

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:h-[clamp(360px,44vh,420px)] lg:grid-cols-[2fr_1fr_1fr] lg:grid-rows-2">
      {tiles.map((photo, index) => {
        const lead = index === 0;
        const last = index === tiles.length - 1;

        return (
          <div
            key={photo.src}
            className={cn(
              "relative overflow-hidden rounded-[6px] bg-[var(--estate-wash)]",
              lead
                ? "col-span-2 aspect-[4/3] rounded-[14px] sm:col-span-4 sm:aspect-[16/9] lg:col-span-1 lg:row-span-2 lg:aspect-auto lg:rounded-r-[6px]"
                : "hidden aspect-[4/3] sm:block lg:aspect-auto",
              // desktop: the price card rises into this corner, so the fifth tile steps aside
              last && "lg:hidden",
              index === 2 && "lg:rounded-tr-[14px]"
            )}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority={lead}
              sizes={lead ? "(max-width: 1024px) 100vw, 660px" : "(max-width: 1024px) 25vw, 330px"}
              className="object-cover"
              style={photo.position ? { objectPosition: photo.position } : undefined}
            />
            {lead ? (
              // on the lead tile, so the overlapping price card never covers it
              <a
                href="#photos"
                className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-[10px] bg-white px-3.5 py-2 text-[13px] text-[var(--estate-ink)] shadow-[0_8px_20px_-8px_rgba(16,37,54,0.45)] transition-colors hover:bg-[var(--estate-wash)] lg:bottom-4 lg:left-4 lg:right-auto"
              >
                <Images aria-hidden className="h-4 w-4" strokeWidth={1.75} />
                View all {photos.length} photos
              </a>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
