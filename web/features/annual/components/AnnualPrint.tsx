import Image from "next/image";
import { cn } from "@/lib/utils";
import { AnnualPhotoPending } from "./AnnualPhotoPending";

export type AnnualPhoto = {
  /** null while the client has not supplied the photo yet */
  src: string | null;
  alt: string;
  /** CSS object-position, for keeping faces in frame */
  position?: string;
};

type AnnualPrintProps = {
  photo: AnnualPhoto;
  caption?: string;
  /** degrees; prints laid on the page sit slightly off square */
  tilt?: number;
  sizes: string;
  className?: string;
  /** aspect class for the photo window, e.g. "aspect-[4/5]" */
  aspect?: string;
  priority?: boolean;
};

/** A loose photographic print: white border, deeper bottom margin for the caption. */
export function AnnualPrint({
  photo,
  caption,
  tilt = 0,
  sizes,
  className,
  aspect = "aspect-[4/5]",
  priority,
}: AnnualPrintProps) {
  return (
    <figure
      className={cn(
        "bg-white p-2.5 pb-3 shadow-[0_22px_40px_-12px_rgba(16,37,54,0.38),0_2px_6px_rgba(16,37,54,0.12)] sm:p-3 sm:pb-3.5",
        className
      )}
      style={tilt ? { transform: `rotate(${tilt}deg)` } : undefined}
    >
      <div className={cn("relative overflow-hidden bg-[var(--annual-table)]", aspect)}>
        {photo.src ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover"
            style={photo.position ? { objectPosition: photo.position } : undefined}
          />
        ) : (
          <AnnualPhotoPending label={photo.alt} />
        )}
      </div>
      {caption ? (
        <figcaption className="annual-folio mt-2.5 text-[11px] uppercase tracking-[0.14em] text-[var(--annual-ink-soft)]">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
