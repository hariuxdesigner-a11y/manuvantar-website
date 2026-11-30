"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { groups, industries, connections, getService } from "@/lib/content";
import type { IndustrySlug, ServiceSlug } from "@/content/types";
import { MARK_PATH, MARK_VIEWBOX } from "./logoPaths";

/**
 * Radial infographic: Manuvantar → capability groups → services → industries.
 * Lines draw in on scroll. Hover/focus a service or industry to trace its connections.
 */
const C = 500;
const R_GROUP = 135;
const R_SERVICE = 285;
const R_IND = 455;
const rad = (deg: number) => (deg * Math.PI) / 180;
const pt = (r: number, deg: number) => [C + r * Math.cos(rad(deg)), C + r * Math.sin(rad(deg))] as const;

export function CapabilityNetwork() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useSafeReducedMotion();
  const show = reduce || inView;
  const [hover, setHover] = useState<{ kind: "s" | "i"; id: string } | null>(null);

  const layout = useMemo(() => {
    const svcOrder = groups.flatMap((g) => g.services);
    const sAngle = new Map<ServiceSlug, number>();
    const sStep = 360 / svcOrder.length;
    svcOrder.forEach((s, i) => sAngle.set(s, -90 + sStep / 2 + i * sStep));
    const gAngle = new Map(groups.map((g) => [g.id, g.services.reduce((a, s) => a + sAngle.get(s)!, 0) / g.services.length]));
    const iAngle = new Map<IndustrySlug, number>();
    industries.forEach((ind, i) => iAngle.set(ind.slug, -90 + (i * 360) / industries.length));
    return { svcOrder, sAngle, gAngle, iAngle };
  }, []);

  const lit = (s: ServiceSlug, i: IndustrySlug) =>
    !hover || (hover.kind === "s" ? hover.id === s : hover.id === i);
  const litService = (s: ServiceSlug) =>
    !hover || (hover.kind === "s" ? hover.id === s : connections.some((c) => c.service === s && c.industry === hover.id));
  const litIndustry = (i: IndustrySlug) =>
    !hover || (hover.kind === "i" ? hover.id === i : connections.some((c) => c.industry === i && c.service === hover.id));

  const draw = (delay: number) => ({
    initial: { pathLength: 0, opacity: 0 },
    animate: show ? { pathLength: 1, opacity: 1 } : {},
    transition: reduce ? { duration: 0 } : { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const, delay },
  });
  const pop = (delay: number) => ({
    initial: { scale: 0, opacity: 0 },
    animate: show ? { scale: 1, opacity: 1 } : {},
    transition: reduce ? { duration: 0 } : { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const, delay },
  });

  return (
    <figure className="relative">
      <svg
        ref={ref}
        viewBox="-270 -50 1540 1080"
        className="h-auto w-full select-none"
        role="group"
        aria-label="Diagram connecting Manuvantar's capability groups and services to the industries they serve"
        onMouseLeave={() => setHover(null)}
      >
        {/* guide rings */}
        {[R_GROUP, R_SERVICE, R_IND].map((r, i) => (
          <motion.circle key={r} cx={C} cy={C} r={r} fill="none" stroke="rgb(220 232 255 / .1)" strokeDasharray="2 6" {...draw(0.1 * i)} />
        ))}

        {/* service → industry links */}
        {connections.map((c, k) => {
          const a = pt(R_SERVICE, layout.sAngle.get(c.service)!);
          const b = pt(R_IND - 14, layout.iAngle.get(c.industry)!);
          const mid = pt((R_SERVICE + R_IND) / 2 - 60, (layout.sAngle.get(c.service)! + layout.iAngle.get(c.industry)!) / 2);
          const on = lit(c.service, c.industry);
          return (
            <motion.path
              key={c.service + c.industry}
              d={`M${a[0]},${a[1]} Q${mid[0]},${mid[1]} ${b[0]},${b[1]}`}
              fill="none"
              stroke={hover && on ? "#9cc2ff" : "rgb(156 194 255 / .28)"}
              strokeWidth={hover && on ? 2 : 1}
              style={{ opacity: hover && !on ? 0.06 : 1, transition: "opacity .3s, stroke .3s" }}
              {...draw(0.9 + (k % 20) * 0.03)}
            />
          );
        })}

        {/* center → group → service spokes */}
        {groups.map((g, gi) => {
          const gp = pt(R_GROUP, layout.gAngle.get(g.id)!);
          return (
            <g key={g.id}>
              <motion.line x1={C} y1={C} x2={gp[0]} y2={gp[1]} stroke="#f5f3ef" strokeWidth={2} {...draw(0.2 + gi * 0.08)} />
              {g.services.map((s) => {
                const sp = pt(R_SERVICE, layout.sAngle.get(s)!);
                return (
                  <motion.line
                    key={s}
                    x1={gp[0]} y1={gp[1]} x2={sp[0]} y2={sp[1]}
                    stroke="#f5f3ef" strokeOpacity={litService(s) ? 0.7 : 0.12} strokeWidth={1.5}
                    {...draw(0.5 + gi * 0.08)}
                  />
                );
              })}
            </g>
          );
        })}

        {/* group nodes */}
        {groups.map((g, gi) => {
          const [x, y] = pt(R_GROUP, layout.gAngle.get(g.id)!);
          return (
            <motion.g key={g.id} style={{ transformOrigin: `${x}px ${y}px` }} {...pop(0.45 + gi * 0.08)}>
              <circle cx={x} cy={y} r={30} fill="#f5f3ef" />
              <text x={x} y={y + 6} textAnchor="middle" fill="#003b89" style={{ font: "600 17px var(--font-mono)" }}>{g.index}</text>
            </motion.g>
          );
        })}

        {/* service nodes */}
        {layout.svcOrder.map((s, si) => {
          const ang = layout.sAngle.get(s)!;
          const [x, y] = pt(R_SERVICE, ang);
          const [lx, ly] = pt(R_SERVICE + 24, ang);
          const svc = getService(s)!;
          const on = litService(s);
          const sc = Math.cos(rad(ang));
          const anchor = Math.abs(sc) < 0.12 ? "middle" : sc > 0 ? "start" : "end";
          const sdy = Math.abs(sc) < 0.12 ? (Math.sin(rad(ang)) < 0 ? -8 : 20) : 6;
          return (
            <motion.g key={s} style={{ transformOrigin: `${x}px ${y}px` }} {...pop(0.7 + si * 0.04)}>
              <Link
                href={`/services/${s}`}
                onMouseEnter={() => setHover({ kind: "s", id: s })}
                onFocus={() => setHover({ kind: "s", id: s })}
                onBlur={() => setHover(null)}
              >
                <circle cx={x} cy={y} r={hover?.id === s ? 15 : 11} fill={on ? "#9cc2ff" : "#123a75"} stroke="#031634" strokeWidth={4} style={{ transition: "all .3s" }} />
                <text
                  x={lx} y={ly + sdy} textAnchor={anchor}
                  fill={on ? "#9cc2ff" : "rgb(156 194 255 / .3)"}
                  style={{ font: "500 16px var(--font-sans)", paintOrder: "stroke", stroke: "#031634", strokeWidth: 6, strokeLinejoin: "round", transition: "fill .3s" }}
                >
                  {svc.shortName.replace(" & Simulation", "")}
                </text>
              </Link>
            </motion.g>
          );
        })}

        {/* industry nodes */}
        {industries.map((ind, ii) => {
          const ang = layout.iAngle.get(ind.slug)!;
          const [x, y] = pt(R_IND, ang);
          const [lx, ly] = pt(R_IND + 24, ang);
          const on = litIndustry(ind.slug);
          const cos = Math.cos(rad(ang));
          const anchor = Math.abs(cos) < 0.2 ? "middle" : cos > 0 ? "start" : "end";
          const dy = Math.abs(cos) < 0.2 ? (Math.sin(rad(ang)) < 0 ? -6 : 18) : 6;
          return (
            <motion.g key={ind.slug} style={{ transformOrigin: `${x}px ${y}px` }} {...pop(1.1 + ii * 0.04)}>
              <Link
                href={`/industries/${ind.slug}`}
                onMouseEnter={() => setHover({ kind: "i", id: ind.slug })}
                onFocus={() => setHover({ kind: "i", id: ind.slug })}
                onBlur={() => setHover(null)}
              >
                <rect x={x - 9} y={y - 9} width={18} height={18} rx={4} fill={on ? "#f5f3ef" : "#123a75"} style={{ transition: "fill .3s" }} />
                <text
                  x={lx} y={ly + dy} textAnchor={anchor}
                  fill={on ? "#f5f3ef" : "rgb(245 243 239 / .3)"}
                  style={{ font: "500 19px var(--font-sans)", letterSpacing: "-0.01em", transition: "fill .3s" }}
                >
                  {ind.shortName}
                </text>
              </Link>
            </motion.g>
          );
        })}

        {/* center logo */}
        <motion.g style={{ transformOrigin: `${C}px ${C}px` }} {...pop(0.1)}>
          <circle cx={C} cy={C} r={58} fill="#003b89" stroke="#9cc2ff" strokeWidth={2} />
          <svg x={C - 32} y={C - 32} width={64} height={64} viewBox={MARK_VIEWBOX}>
            <path d={MARK_PATH} fill="#f5f3ef" fillRule="evenodd" />
          </svg>
        </motion.g>
      </svg>
      <figcaption className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-paper/60">
        <span className="flex items-center gap-2"><span className="inline-block size-3 rounded-full bg-paper" /> Capability group</span>
        <span className="flex items-center gap-2"><span className="inline-block size-3 rounded-full bg-sky" /> Service</span>
        <span className="flex items-center gap-2"><span className="inline-block size-3 rounded-[3px] bg-paper" /> Industry</span>
        <span className="text-paper/60">Hover a service or industry to trace its connections. Click to open it.</span>
      </figcaption>
    </figure>
  );
}
