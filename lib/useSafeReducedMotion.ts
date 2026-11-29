"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

/**
 * Like useReducedMotion, but returns false until after hydration so the server
 * HTML and the first client render always match.
 */
export function useSafeReducedMotion() {
  const raw = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && !!raw;
}
