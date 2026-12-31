"use client";

import { useEffect } from "react";

// Every in-page jump on the site glides through here. The browser's own smooth scroll takes over a second on a
// long handbook and cannot be sped up.
const BASE = 350; // ms
const FAR = 250; // ms more for the longest trip
const SCREENS = 3; // the most that scrolls past

let raf = 0;

export const isGliding = () => raf !== 0;

const stop = () => {
  cancelAnimationFrame(raf);
  raf = 0;
};

// quick to leave, slow to settle
const ease = (p: number) => 1 - (1 - p) ** 3 * (1 + 3 * p);

/** Makes the jump, then replays it as a glide. Long trips skip their middle at top speed, where it is only a blur. */
export function glide(jump: () => void) {
  stop();
  const from = window.scrollY;
  jump();
  const to = window.scrollY;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || to === from)
    return;

  const most = window.innerHeight * SCREENS;
  const trip = Math.max(-most, Math.min(most, to - from));
  const ms = BASE + (FAR * Math.abs(trip)) / most;
  const start = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, Math.max(0, (now - start) / ms));
    const gone = trip * ease(p);
    window.scrollTo({ top: ease(p) < 0.5 ? from + gone : to - trip + gone });
    // one more frame at the end, so the last scroll event still counts as part of the glide
    raf = requestAnimationFrame(p < 1 ? step : stop);
  };
  window.scrollTo({ top: from });
  raf = requestAnimationFrame(step);
}

/** Glides every #link, and lets go the moment the reader scrolls. */
export function GlideLinks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;
      const link = (event.target as Element).closest('a[href^="#"]');
      const hash = link?.getAttribute("href");
      if (!hash) return;
      event.preventDefault();
      glide(() => {
        // the browser's own jump also moves keyboard focus and adds to the history; it ignores a repeated hash
        if (location.hash === hash)
          document.getElementById(hash.slice(1))?.scrollIntoView();
        else location.hash = hash;
      });
    };

    const taking = ["wheel", "touchstart", "pointerdown", "keydown"];
    // capture: runs before the page's own handlers, so an Enter that starts a glide doesn't also end it
    const first = { capture: true, passive: true };
    document.addEventListener("click", onClick);
    taking.forEach((name) => addEventListener(name, stop, first));
    return () => {
      document.removeEventListener("click", onClick);
      taking.forEach((name) => removeEventListener(name, stop, first));
    };
  }, []);

  return null;
}
