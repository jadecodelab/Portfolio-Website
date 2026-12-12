import type { CSSProperties } from "react";

/** Delay for a .motion-enter element (page-load entrance). */
export function enterDelay(ms: number) {
  return { "--enter-delay": `${ms}ms` } as CSSProperties;
}

/** Delay for a [data-reveal] element, e.g. to stagger cards in a grid. */
export function revealDelay(ms: number) {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}
