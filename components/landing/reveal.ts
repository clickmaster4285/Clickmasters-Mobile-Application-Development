import type { CSSProperties } from "react";

/** Inline style for a staggered `data-reveal` element (see ScrollReveal). */
export function revealDelay(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}
