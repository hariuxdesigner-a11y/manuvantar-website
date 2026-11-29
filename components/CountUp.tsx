"use client";

import { animate, useInView } from "motion/react";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { useEffect, useRef, useState } from "react";

export function CountUp({ to, pad = 2 }: { to: number; pad?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useSafeReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (reduce) {
      setV(to);
      return;
    }
    if (!inView) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, reduce, to]);
  return (
    <span ref={ref} aria-label={String(to)}>
      {String(v).padStart(pad, "0")}
    </span>
  );
}
