"use client";

import { useEffect } from "react";

/** Points every link to /handbooks/ at a random handbook, picked on hover so the page can load before the click. */
export function RandomHandbookLinks({ slugs }: { slugs: string[] }) {
  useEffect(() => {
    const aim = (event: Event) => {
      const link = (event.target as Element).closest?.<HTMLAnchorElement>(
        'a[href="/handbooks/"], a[data-random]'
      );
      if (!link) return;
      // hovering again picks again; focus and click keep the page that is already loading
      const entered =
        event.type === "pointerover" &&
        !link.contains((event as PointerEvent).relatedTarget as Node | null);
      if ("random" in link.dataset && !entered) return;

      const others = slugs.filter(
        (slug) => !location.pathname.includes(`/${slug}/`)
      );
      const slug = others[Math.floor(Math.random() * others.length)];
      link.dataset.random = "";
      link.href = `/handbooks/${slug}/`;
    };

    const events = ["pointerover", "focusin", "click"];
    events.forEach((name) => document.addEventListener(name, aim, true));
    return () =>
      events.forEach((name) => document.removeEventListener(name, aim, true));
  }, [slugs]);

  return null;
}
