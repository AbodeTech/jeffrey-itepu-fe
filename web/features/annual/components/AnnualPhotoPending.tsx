import { ImagePlus } from "lucide-react";
import { cn } from "@/lib/utils";

type AnnualPhotoPendingProps = {
  label: string;
  tone?: "page" | "lounge";
  className?: string;
};

/**
 * Holds the place of a real photo the client has not supplied yet (the car, Kenya,
 * prize winners). Reads as an empty mount in the album, never as a finished image.
 */
export function AnnualPhotoPending({ label, tone = "page", className }: AnnualPhotoPendingProps) {
  const lounge = tone === "lounge";

  return (
    <div
      role="img"
      aria-label={`Photo coming soon: ${label}`}
      className={cn(
        "absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center",
        lounge ? "bg-[#162a39] text-[var(--annual-lounge-soft)]" : "bg-[#eef2f5] text-[var(--annual-mute)]",
        className
      )}
    >
      <span
        aria-hidden
        className={cn("absolute inset-3 border border-dashed", lounge ? "border-[#3c5466]" : "border-[#c3cfd8]")}
      />
      <ImagePlus aria-hidden className="relative h-6 w-6" strokeWidth={1.5} />
      <span className="relative max-w-[22ch] text-[11px] uppercase leading-[1.6] tracking-[0.16em]">
        {label}
        <br />
        photo coming
      </span>
    </div>
  );
}
