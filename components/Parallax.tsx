"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";

/** Subtle vertical parallax for images and plates. */
export function Parallax({ children, amount = 40, className = "" }: { children: ReactNode; amount?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [amount, -amount]);
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={reduce ? undefined : { y, scale: 1.08 }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}
