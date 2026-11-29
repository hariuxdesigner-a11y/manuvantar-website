"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Makes every stroke inside an SVG draw itself in when it scrolls into view.
 * Uses pathLength=1 + stroke-dashoffset (see .plate-anim in globals.css).
 * Does nothing under prefers-reduced-motion.
 */
export function DrawOnView({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.querySelectorAll("path,line,polyline,polygon,circle,ellipse,rect").forEach((n) => n.setAttribute("pathLength", "1"));
    el.classList.add("plate-anim");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-drawn");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
