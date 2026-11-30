"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { ServiceVideo } from "@/content/types";

/**
 * Click-to-play explainer: shows a light poster first, loads the video only
 * when the visitor presses play (keeps the page fast), with English captions.
 */
export function ServiceVideoPlayer({
  video,
  autoStart = false,
  showTranscript = true,
  label = "Watch the explainer",
  priority = false,
}: {
  video: ServiceVideo;
  autoStart?: boolean;
  showTranscript?: boolean;
  label?: string;
  /** Above the fold: load the poster straight away. */
  priority?: boolean;
}) {
  const [playing, setPlaying] = useState(autoStart);

  return (
    <figure>
      <div className="relative aspect-video w-full overflow-hidden border border-line bg-paper-2">
        {playing ? (
          <video
            className="absolute inset-0 h-full w-full bg-ink"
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
            aria-label={`${label}: ${video.title} (${video.durationLabel})`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={video.poster} alt="" loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            <span className="absolute inset-0 bg-gradient-to-t from-night/25 via-transparent to-transparent" aria-hidden />
            <span className="absolute bottom-3 left-3 flex items-center gap-3 rounded-full bg-night/90 py-1.5 pl-1.5 pr-4 sm:bottom-4 sm:left-4 sm:py-2 sm:pl-2 sm:pr-5 text-paper shadow-lg backdrop-blur transition-colors duration-300 group-hover:bg-accent md:bottom-6 md:left-6 md:gap-4 md:pr-6">
              <span className="grid size-9 place-items-center rounded-full bg-paper sm:size-11 text-accent transition-transform duration-500 group-hover:scale-110 md:size-14">
                <Play className="ml-0.5 size-5 fill-current md:size-6" />
              </span>
              <span className="text-left">
                <span className="hidden text-base font-medium tracking-tight sm:block md:text-lg">{label}</span>
                <span className="t-label block text-paper/75">{video.durationLabel}<span className="hidden sm:inline"> · with captions</span></span>
              </span>
            </span>
          </button>
        )}
      </div>
      {showTranscript && (
        <figcaption className="mt-4">
          <details className="group max-w-3xl">
            <summary className="t-label cursor-pointer text-muted hover:text-accent">Read the transcript</summary>
            <div className="mt-4 space-y-3 text-ink-2">
              {video.transcript.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </details>
        </figcaption>
      )}
    </figure>
  );
}
