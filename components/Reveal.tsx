"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const ease = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts content into view once. Under reduced motion it simply appears. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
}) {
  const reduce = useSafeReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      {...(reduce ? { animate: { opacity: 1, y: 0 } } : { whileInView: { opacity: 1, y: 0 } })}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={reduce ? { duration: 0 } : { duration: 1, ease, delay }}
    >
      {children}
    </Comp>
  );
}

/** Reveals a heading line by line with a mask. The in-view trigger sits on the heading itself. */
export function LineReveal({
  lines,
  className,
  as = "h2",
  delay = 0,
  accentLast = false,
}: {
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "p";
  delay?: number;
  accentLast?: boolean;
}) {
  const reduce = useSafeReducedMotion();
  const Comp = motion[as];
  return (
    <Comp
      className={className}
      initial="hidden"
      {...(reduce ? { animate: "show" } : { whileInView: "show" })}
      viewport={{ once: true, amount: 0.1 }}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`block ${accentLast && i === lines.length - 1 ? "text-accent" : ""}`}
            variants={{ hidden: { y: "105%" }, show: { y: "0%" } }}
            transition={reduce ? { duration: 0 } : { duration: 1.1, ease, delay: delay + i * 0.08 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Comp>
  );
}
