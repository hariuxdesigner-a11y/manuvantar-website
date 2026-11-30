"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import type { ServiceVideo } from "@/content/types";
import { ServiceVideoPlayer } from "./ServiceVideoPlayer";

export type ShowcaseItem = { slug: string; name: string; group: string; video: ServiceVideo };

/**
 * "See it in a minute": pick any service and watch its explainer in place.
 * The list is a set of buttons; the player swaps without leaving the page.
 */
export function VideoShowcase({ items }: { items: ShowcaseItem[] }) {
  const [active, setActive] = useState(0);
  const [started, setStarted] = useState(false);
  const cur = items[active];

  return (
    <div className="grid-12 gap-y-8">
      <div className="col-span-12 lg:col-span-4">
        <p className="t-label text-muted" id="showcase-pick">Choose a service</p>
        <ul
          className="-mx-5 mt-4 flex snap-x gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:block lg:overflow-visible lg:px-0 lg:pb-0"
          aria-labelledby="showcase-pick"
        >
          {items.map((it, i) => {
            const on = i === active;
            return (
              <li key={it.slug} className="shrink-0 snap-start lg:border-t lg:border-line lg:last:border-b">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    setActive(i);
                    setStarted(true);
                  }}
                  className={`group flex w-full items-center gap-3 rounded-full border px-4 py-2.5 text-left transition-colors duration-300 lg:rounded-none lg:border-0 lg:px-2 lg:py-2.5 ${
                    on ? "border-accent bg-accent text-paper lg:bg-accent-soft lg:text-accent" : "border-line hover:text-accent"
                  }`}
                >
                  <span
                    className={`hidden size-7 shrink-0 place-items-center rounded-full transition-colors lg:grid ${
                      on ? "bg-accent text-paper" : "bg-paper-2 text-accent group-hover:bg-accent group-hover:text-paper"
                    }`}
                    aria-hidden
                  >
                    <Play className="ml-0.5 size-3 fill-current" />
                  </span>
                  <span className="whitespace-nowrap text-sm tracking-tight lg:flex-1 lg:whitespace-normal lg:text-base">{it.name}</span>
                  <span className={`t-label hidden tabular-nums lg:inline ${on ? "text-accent" : "text-muted"}`}>{it.video.durationLabel}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="col-span-12 lg:col-span-8">
        <div className="lg:sticky lg:top-24">
        <ServiceVideoPlayer key={cur.slug} video={cur.video} autoStart={started} showTranscript={false} label={`Watch: ${cur.name}`} />
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
          <p className="t-label text-muted">{cur.group}</p>
          <Link href={`/services/${cur.slug}`} className="ulink inline-flex items-center gap-2 text-sm">
            Explore {cur.name} <ArrowRight size={14} />
          </Link>
        </div>
        </div>
      </div>
    </div>
  );
}
