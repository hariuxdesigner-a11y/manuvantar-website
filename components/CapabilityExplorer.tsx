"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { groups, industries, connections, services, getService } from "@/lib/content";
import type { IndustrySlug } from "@/content/types";

const ease = [0.16, 1, 0.3, 1] as const;

/** Pick an industry and see which services apply to it, and how. */
export function CapabilityExplorer({ initial = "engineering-manufacturing" as IndustrySlug }) {
  const [active, setActive] = useState<IndustrySlug>(initial);
  const reduce = useSafeReducedMotion();
  const ind = industries.find((i) => i.slug === active)!;
  const links = connections.filter((c) => c.industry === active);

  return (
    <div>
      <div role="tablist" aria-label="Choose an industry" className="flex flex-wrap gap-2">
        {industries.map((i) => (
          <button
            key={i.slug}
            role="tab"
            type="button"
            aria-selected={active === i.slug}
            aria-controls="explorer-panel"
            onClick={() => setActive(i.slug)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
              active === i.slug ? "border-accent bg-accent text-paper" : "border-line-strong hover:border-ink"
            }`}
          >
            {i.shortName}
          </button>
        ))}
      </div>

      <div id="explorer-panel" role="tabpanel" aria-live="polite" className="mt-10 grid gap-px border border-line bg-line md:grid-cols-3 xl:grid-cols-5">
        {groups.map((g) => (
          <div key={g.id} className="bg-paper p-5 md:p-6">
            <p className="t-label text-muted">{g.index} / {g.verb}</p>
            <ul className="mt-5 space-y-5">
              {g.services.map((s) => {
                const svc = getService(s)!;
                const c = links.find((l) => l.service === s);
                return (
                  <li key={s} className={`transition-opacity duration-500 ${c ? "" : "text-muted"}`}>
                    <Link href={`/services/${s}`} className="group flex items-start gap-3">
                      <span className={`mt-2 size-2 shrink-0 rounded-full transition-colors duration-500 ${c ? "bg-accent" : "border border-line-strong"}`} aria-hidden />
                      <span>
                        <span className={`block tracking-tight group-hover:text-accent ${c ? "font-medium" : ""}`}>{svc.shortName}{!c && <span className="sr-only"> (not typically used in this sector)</span>}</span>
                        <AnimatePresence mode="wait" initial={false}>
                          {c && (
                            <motion.span
                              key={active + s}
                              className="mt-1 block text-sm leading-snug text-ink-2"
                              initial={reduce ? false : { opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.4, ease }}
                            >
                              {c.title}
                            </motion.span>
                          )}
                        </AnimatePresence>
                        {!c && <span className="sr-only">Not typically applied in {ind.name}</span>}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          {links.length} of {services.length} services apply to {ind.name}. We only list a service where there is a practical use case.
        </p>
        <Link href={`/industries/${ind.slug}`} className="group inline-flex items-center gap-2 text-sm font-medium">
          <span className="ulink">See {ind.shortName} solutions</span>
          <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
