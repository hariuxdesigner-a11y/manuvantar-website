"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import type { ServiceVideo } from "@/content/types";

/**
 * Click-to-play explainer: shows a light poster first, loads the video only
 * when the visitor presses play (keeps the page fast), with English captions.
 */
export function ServiceVideoPlayer({ video }: { video: ServiceVideo }) {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);

  return (
    <figure>
      <div className="relative aspect-video w-full overflow-hidden bg-accent">
        {playing ? (
          <video
            ref={ref}
            className="absolute inset-0 h-full w-full"
            src={video.src}
            poster={video.poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
            aria-label={video.title}
          >
            <track kind="captions" src={video.captions} srcLang="en" label="English" default />
          </video>
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Play video: ${video.title} (${video.durationLabel})`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={video.poster} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            <span className="absolute bottom-6 left-6 flex items-center gap-4 md:bottom-10 md:left-10">
              <span className="grid size-16 place-items-center rounded-full bg-paper text-accent transition-transform duration-500 group-hover:scale-110 md:size-20">
                <Play className="ml-1 size-7 fill-current md:size-8" />
              </span>
              <span className="text-left text-paper">
                <span className="block text-lg font-medium tracking-tight md:text-xl">Watch the explainer</span>
                <span className="t-label block text-paper/70">{video.durationLabel} · with captions</span>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <details className="group max-w-3xl">
          <summary className="t-label cursor-pointer text-muted hover:text-accent">Read the transcript</summary>
          <div className="mt-4 space-y-3 text-ink-2">
            {video.transcript.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </details>
        <span className="text-xs text-muted">Voiceover: Piper TTS, LibriTTS voice (CC BY 4.0)</span>
      </figcaption>
    </figure>
  );
}
