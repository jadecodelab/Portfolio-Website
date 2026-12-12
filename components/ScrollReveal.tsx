"use client";

import { useEffect } from "react";

/**
 * Fades [data-reveal] elements up as they scroll into view (styles in app/globals.css).
 *
 * Content is only hidden once this script is running: it adds .reveal-ready to <html>
 * itself, after marking whatever is already on screen as revealed. If the JavaScript
 * never loads, nothing is hidden. Also watches the DOM for new elements (route changes,
 * filtered lists).
 */
export function ScrollReveal() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    // On the first pass, anything already on screen (or scrolled past) shows at once,
    // so nothing visible flickers out. Later passes animate new elements in.
    const scan = (firstPass: boolean) => {
      document
        .querySelectorAll("[data-reveal]:not(.is-revealed)")
        .forEach((element) => {
          const rect = element.getBoundingClientRect();
          if (rect.bottom < 0 || (firstPass && rect.top < window.innerHeight)) {
            element.classList.add("is-revealed");
          } else {
            observer.observe(element);
          }
        });
    };

    scan(true);
    document.documentElement.classList.add("reveal-ready");

    const mutations = new MutationObserver(() => scan(false));
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return null;
}
