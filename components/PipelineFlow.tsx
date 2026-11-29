"use client";

import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Glyph, PipelineStep } from "@/content/types";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

/** Small line icons for each pipeline stage (48×48). */
const G: Record<Glyph, ReactNode> = {
  storyboard: (
    <>
      <rect x="4" y="8" width="18" height="13" /><rect x="26" y="8" width="18" height="13" />
      <rect x="4" y="27" width="18" height="13" /><rect x="26" y="27" width="18" height="13" />
      <circle cx="11" cy="14" r="2.5" /><path d="M30 18l4-5 4 5" /><path d="M8 37l5-5 5 5" /><path d="M30 33h10" />
    </>
  ),
  layout: (
    <>
      <rect x="6" y="10" width="36" height="26" /><path d="M24 10v26M6 23h36" strokeDasharray="2 3" />
      <path d="M14 36l-6 8M34 36l6 8" /><circle cx="24" cy="23" r="4" />
    </>
  ),
  character: (
    <>
      <circle cx="24" cy="11" r="6" /><path d="M24 17v14M24 31l-7 11M24 31l7 11M24 21l-9 6M24 21l9 6" />
      <circle cx="24" cy="21" r="1.8" className="fillc" /><circle cx="24" cy="31" r="1.8" className="fillc" />
      <circle cx="15" cy="27" r="1.8" className="fillc" /><circle cx="33" cy="27" r="1.8" className="fillc" />
    </>
  ),
  animation: (
    <>
      <path d="M4 42h40" /><path d="M8 40C11 14 17 14 20 40C23 22 28 22 31 40C33 30 37 30 39 40" strokeDasharray="2 3" />
      <circle cx="8" cy="36" r="3" /><circle cx="14" cy="18" r="3" /><circle cx="25" cy="26" r="3" /><circle cx="35" cy="31" r="3" className="fillc" />
    </>
  ),
  vfx: (
    <>
      <path d="M24 6v8M24 34v8M6 24h8M34 24h8M11 11l6 6M31 31l6 6M37 11l-6 6M17 31l-6 6" />
      <circle cx="24" cy="24" r="5" className="fillc" />
    </>
  ),
  compositing: (
    <>
      <rect x="4" y="18" width="26" height="20" /><rect x="11" y="12" width="26" height="20" /><rect x="18" y="6" width="26" height="20" className="fillsoft" />
    </>
  ),
  post: (
    <>
      <rect x="4" y="9" width="40" height="22" /><path d="M8 9v22M40 9v22" strokeDasharray="2 2" /><path d="M21 15l8 5-8 5z" className="fillc" />
      <path d="M6 41h3M11 37v8M15 39v4M19 36v10M23 38v6M27 35v12M31 38v6M35 40v2M39 38v6" />
    </>
  ),
  concept: (
    <>
      <path d="M18 34h12M19 39h10M21 44h6" /><path d="M24 4a12 12 0 0 1 7 22c-1.4 1-2 2.3-2 4h-10c0-1.7-.6-3-2-4A12 12 0 0 1 24 4z" />
      <path d="M19 18l5-5 5 5v7H19z" className="fillsoft" />
    </>
  ),
  design: (
    <>
      <path d="M6 22L24 7l18 15" /><path d="M10 19v23h28V19" /><rect x="15" y="26" width="7" height="7" /><path d="M28 42V30h6v12" />
      <path d="M4 46h40" strokeDasharray="2 3" />
    </>
  ),
  engineering: (
    <>
      <rect x="12" y="6" width="14" height="34" /><path d="M12 13h14M12 20h14M12 27h14M12 34h14" strokeDasharray="2 2" />
      <path d="M33 6v34M30 6h6M30 40h6" /><path d="M6 44h36" /><circle cx="19" cy="23" r="2" className="fillc" />
    </>
  ),
  printer: (
    <>
      <path d="M6 44V6h36v38" /><rect x="20" y="4" width="10" height="6" /><path d="M25 10v14" /><path d="M22 24h6l-3 4z" className="fillc" />
      <path d="M11 41h26M11 37h26M11 33h14" strokeWidth="2.6" />
    </>
  ),
  reinforce: (
    <>
      <rect x="8" y="6" width="32" height="36" /><path d="M8 15h32M8 24h32M8 33h32" /><path d="M17 6v36M31 6v36" strokeDasharray="3 2" />
      <circle cx="17" cy="24" r="2" className="fillc" /><circle cx="31" cy="24" r="2" className="fillc" />
    </>
  ),
  cad: (
    <>
      <path d="M24 6l16 9v18l-16 9-16-9V15z" /><path d="M8 15l16 9 16-9M24 24v18" /><path d="M16 10.5l16 9M32 10.5l-16 9" strokeDasharray="2 3" />
    </>
  ),
  material: (
    <>
      <circle cx="24" cy="24" r="16" /><path d="M14 18a12 12 0 0 1 10-6" /><circle cx="18" cy="17" r="2.5" className="fillc" />
      <path d="M8 26c6 6 26 6 32 0" strokeDasharray="2 3" />
    </>
  ),
  simulate: (
    <>
      <circle cx="20" cy="26" r="9" /><circle cx="20" cy="26" r="3" className="fillc" />
      <path d="M20 13v4M20 35v4M7 26h4M29 26h4M11 17l3 3M26 32l3 3M29 17l-3 3M14 32l-3 3" />
      <path d="M34 8a10 10 0 0 1 6 10" /><path d="M40 18l-3-2M40 18l1-3" />
    </>
  ),
  finish: (
    <>
      <path d="M6 22L24 7l18 15" /><path d="M10 19v23h28V19" /><path d="M17 29l5 5 9-10" />
    </>
  ),
};

export function PipelineFlow({ steps }: { steps: PipelineStep[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useSafeReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 50%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const n = steps.length;
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (reduce) setActive(n);
  }, [reduce, n]);
  useMotionValueEvent(p, "change", (v) => {
    if (!reduce) setActive(Math.min(n, Math.floor(v * n + 0.35)));
  });

  return (
    <ol
      ref={ref}
      className="relative grid gap-y-10 xl:gap-x-5"
      style={{ ["--n" as string]: n }}
      data-steps={n}
    >
      <style>{`@media (min-width:1280px){ol[data-steps="${n}"]{grid-template-columns:repeat(${n},minmax(0,1fr))}}`}</style>
      {/* track: vertical below xl, horizontal at xl */}
      <div className="absolute bottom-6 left-[27px] top-6 w-px bg-line-strong xl:hidden" aria-hidden>
        <motion.div className="h-full w-full origin-top bg-accent" style={reduce ? undefined : { scaleY: p }} />
      </div>
      <div className="absolute left-7 right-7 top-[27px] hidden h-px bg-line-strong xl:block" aria-hidden>
        <motion.div className="h-full w-full origin-left bg-accent" style={reduce ? undefined : { scaleX: p }} />
      </div>
      {steps.map((s, i) => {
        const on = i < active;
        return (
          <li key={s.title} className="relative grid grid-cols-[56px_minmax(0,1fr)] gap-x-5 xl:block">
            <span
              className={`relative z-10 grid size-14 place-items-center rounded-full border transition-all duration-500 ${
                on ? "border-accent bg-accent text-paper" : "border-line-strong bg-paper text-muted"
              }`}
              aria-hidden
            >
              <svg viewBox="0 0 48 48" className={`size-8 pipeline-glyph ${on ? "is-on" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                {G[s.glyph]}
              </svg>
            </span>
            <div className="xl:mt-6">
              <span className={`t-label transition-colors duration-500 ${on ? "text-accent" : "text-muted"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={`mt-2 text-xl font-medium tracking-tight transition-colors duration-500 ${on ? "text-ink" : "text-ink/55"}`}>{s.title}</h3>
              <p className={`mt-2 text-[0.95rem] leading-relaxed transition-colors duration-500 ${on ? "text-ink-2" : "text-ink-2/75"}`}>{s.text}</p>
              {s.items && (
                <ul className="mt-3 flex flex-wrap gap-1.5 xl:block xl:space-y-1">
                  {s.items.map((it) => (
                    <li key={it} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-ink-2 xl:rounded-none xl:border-0 xl:px-0 xl:text-[0.8rem] xl:text-muted">
                      {it}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
