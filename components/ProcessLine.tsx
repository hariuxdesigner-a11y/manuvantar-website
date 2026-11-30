"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

type Step = { n: string; t: string; d: string };

/** Approach infographic: a line fills as you scroll and each stage lights up when reached. */
export function ProcessLine({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 45%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (reduce) setActive(steps.length);
  }, [reduce, steps.length]);
  useMotionValueEvent(p, "change", (v) => {
    if (!reduce) setActive(Math.min(steps.length, Math.floor(v * steps.length + 0.25)));
  });
  return (
    <ol ref={ref} className="relative mt-20 grid gap-y-12 md:grid-cols-4 md:gap-x-8">
      {/* Track: vertical on mobile, horizontal on desktop */}
      <div className="absolute left-[7px] top-2 h-[calc(100%-1rem)] w-px bg-line-strong md:hidden" aria-hidden>
        <motion.div className="h-full w-full origin-top bg-accent" style={reduce ? undefined : { scaleY: p }} />
      </div>
      <div className="absolute left-0 top-[7px] hidden h-px w-full bg-line-strong md:block" aria-hidden>
        <motion.div className="h-full w-full origin-left bg-accent" style={reduce ? undefined : { scaleX: p }} />
      </div>
      {steps.map((s, i) => {
        const on = i < active;
        return (
          <li key={s.n} className="relative pl-10 md:pl-0 md:pt-12">
            <span
              className={`absolute left-0 top-1 size-[15px] rounded-full border-2 transition-all duration-500 md:top-0 ${
                on ? "scale-110 border-accent bg-accent" : "border-line-strong bg-paper-2"
              }`}
              aria-hidden
            />
            <span className={`t-label transition-colors duration-500 ${on ? "text-accent" : "text-muted"}`}>{s.n}</span>
            <h3 className={`t-h3 mt-4 transition-colors duration-500 md:mt-6 ${on ? "text-ink" : "text-ink/70"}`}>{s.t}</h3>
            <p className={`mt-3 transition-colors duration-500 ${on ? "text-ink-2" : "text-ink-2/75"}`}>{s.d}</p>
          </li>
        );
      })}
    </ol>
  );
}
