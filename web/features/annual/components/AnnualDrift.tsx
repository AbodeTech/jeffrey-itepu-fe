"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type AnnualDriftProps = {
  children: ReactNode;
  /** Pixels travelled across the element's pass through the viewport. Negative drifts up. */
  distance?: number;
  className?: string;
};

/**
 * The Annual's one motion idea: prints and portraits sit on their own plane and drift
 * at a different speed from the page as it scrolls. Content is visible at rest; reduced
 * motion keeps every plane still.
 */
export function AnnualDrift({ children, distance = -60, className }: AnnualDriftProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-distance / 2, distance / 2]);

  return (
    <motion.div ref={ref} style={reduceMotion ? undefined : { y }} className={cn("relative will-change-transform", className)}>
      {children}
    </motion.div>
  );
}
