"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

/**
 * A single hand-drawn style line that draws itself across a section as you scroll,
 * like the scribble path on the reference site. Decorative only.
 */
export function ScrollPath({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 30%"] });
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 25, mass: 0.4 });
  const d =
    "M-40 120 C 180 40, 320 260, 520 170 S 820 -10, 940 160 S 1080 420, 860 470 S 520 380, 600 560 S 1080 720, 1240 560";
  return (
    <div ref={ref} className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
      <svg viewBox="0 0 1200 700" preserveAspectRatio="none" className="h-full w-full overflow-visible">
        <path d={d} fill="none" stroke="var(--color-accent-soft)" strokeWidth="38" strokeLinecap="round" />
        <motion.path
          d={d}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="38"
          strokeLinecap="round"
          style={reduce ? undefined : { pathLength: p }}
        />
      </svg>
    </div>
  );
}
