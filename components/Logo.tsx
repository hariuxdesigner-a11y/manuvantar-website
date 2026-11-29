import { LOGO_MARK, LOGO_WORDMARK, LOGO_STACKED } from "@/content/logo";

/**
 * Official Manuvantar logo (vector trace of the logo on manuvantar.com).
 * Colour is set with `color` (defaults to currentColor), so the same logo works
 * in brand navy on light backgrounds and in white on navy.
 */
export function LogoMark({ className = "size-8", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox={LOGO_MARK.viewBox} className={className} aria-hidden>
      <path d={LOGO_MARK.d} fill={color} fillRule="evenodd" />
    </svg>
  );
}

export function LogoWordmark({ className = "h-4 w-auto", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox={LOGO_WORDMARK.viewBox} className={className} aria-hidden>
      <path d={LOGO_WORDMARK.d} fill={color} fillRule="evenodd" />
    </svg>
  );
}

/** Stacked lockup, exactly as the original logo artwork. */
export function LogoStacked({ className = "h-24 w-auto", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox={LOGO_STACKED.viewBox} className={className} role="img" aria-label="Manuvantar">
      <path d={LOGO_STACKED.d} fill={color} fillRule="evenodd" />
    </svg>
  );
}

/** Horizontal lockup for the header and footer: mark + wordmark + "Technologies". */
export function Logo({ inverted = false }: { inverted?: boolean }) {
  const c = inverted ? "#f5f3ef" : "var(--color-accent)";
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-9 shrink-0" color={c} />
      <span className="flex flex-col gap-[5px]">
        <LogoWordmark className="h-[15px] w-auto" color={c} />
        <span className={`t-label block !text-[0.55rem] !leading-none !tracking-[0.3em] ${inverted ? "text-paper/60" : "text-muted"}`}>Technologies</span>
      </span>
      <span className="sr-only">Manuvantar Technologies</span>
    </span>
  );
}

/** Alias used by the footer. */
export const Wordmark = LogoWordmark;
