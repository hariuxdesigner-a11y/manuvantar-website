"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/** Oversized type that slides horizontally as the page scrolls. */
export function ScrollMarquee({ words, className = "", reverse = false }: { words: string[]; className?: string; reverse?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], reverse ? ["-30%", "0%"] : ["0%", "-30%"]);
  const row = [...words, ...words, ...words];
  return (
    <div ref={ref} className={`overflow-hidden whitespace-nowrap ${className}`} aria-hidden>
      <motion.div style={reduce ? undefined : { x }} className="inline-flex items-center gap-[0.35em]">
        {row.map((w, i) => (
          <span key={i} className="inline-flex items-center gap-[0.35em]">
            <span className={i % 2 ? "text-transparent [-webkit-text-stroke:1.5px_currentColor]" : ""}>{w}</span>
            <span className="inline-block size-[0.18em] rounded-full bg-current opacity-60" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
