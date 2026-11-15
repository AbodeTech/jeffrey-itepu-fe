"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const slides = [
  {
    src: "/assets/peace.webp",
    alt: "Jeffrey Itepu giving a peace sign",
    position: "50% 50%",
  },
  {
    src: "/images/speaking/speaking-2.jpg",
    alt: "Jeffrey Itepu looking out over a graduation audience from the stage",
    position: "85% 50%",
  },
  {
    src: "/images/speaking/speaking-3.jpg",
    alt: "Jeffrey Itepu on stage at the Africa Wealth Festival",
    position: "46% 50%",
  },
] as const;

const AUTO_PLAY_MS = 5000;

export function BookJeffSpeakingGallery() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || paused) return;

    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, AUTO_PLAY_MS);
    return () => clearInterval(id);
  }, [paused]);

  const goPrev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((prev) => (prev + 1) % slides.length);

  const slide = slides[index];

  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-2xl bg-[#0F2433]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Jeffrey Itepu at speaking engagements"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={slide.src}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            className="object-cover"
            style={{ objectPosition: slide.position }}
            sizes="(max-width: 1024px) 100vw, (max-width: 1280px) 50vw, 563px"
            priority={index === 0}
          />
        </motion.div>
      </AnimatePresence>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3"
        style={{
          background: "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.55) 100%)",
        }}
      />

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 p-3 sm:p-4 lg:p-5">
        <div className="flex items-center" role="tablist" aria-label="Speaking photos">
          {slides.map((item, dotIndex) => (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={dotIndex === index}
              aria-label={`Show photo ${dotIndex + 1}`}
              onClick={() => setIndex(dotIndex)}
              className="flex h-8 items-center justify-center rounded-full px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span
                className={cn(
                  "rounded-full transition-all",
                  dotIndex === index ? "h-1.5 w-4 bg-white" : "h-1.5 w-1.5 bg-white/60",
                )}
              />
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="Previous photo"
            onClick={goPrev}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path
                d="M10 3L5 8l5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={goNext}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition hover:bg-white/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path
                d="M6 3l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
