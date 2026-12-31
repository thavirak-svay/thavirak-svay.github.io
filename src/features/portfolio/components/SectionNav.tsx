"use client";

import { useEffect, useRef, useState } from "react";
import { isGliding } from "@/lib/glide";

export const SectionNav = ({
  sections,
}: {
  sections: { id: string; label: string }[];
}) => {
  const [active, setActive] = useState(sections[0].id);
  // a clicked section stays lit until the reader scrolls on from it
  const chosen = useRef(false);

  useEffect(() => {
    // Short sections at the end never reach the 30% line, so the bottom of the page counts as the last one.
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.3;
      let current = sections[0].id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = sections[sections.length - 1].id;
      setActive(current);
    };
    const onScroll = () => {
      if (chosen.current && isGliding()) return;
      chosen.current = false;
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);

  return (
    <nav aria-label="Sections" className="relative hidden lg:block">
      <ul className="space-y-1">
        {sections.map((s) => {
          const on = s.id === active;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                onClick={() => {
                  chosen.current = true;
                  setActive(s.id);
                }}
                aria-current={on ? "true" : undefined}
                className={`group flex items-center gap-3 py-1 font-body text-[0.84rem] font-medium transition-colors duration-(--dur-micro) ${
                  on ? "text-(--accent)" : "text-(--muted) hover:text-(--text)"
                }`}
              >
                <span
                  aria-hidden
                  className={`h-px transition-[width,background-color] duration-(--dur-move) ease-(--ease-out) ${
                    on
                      ? "w-11 bg-(--accent)"
                      : "w-5 bg-(--border-dark) group-hover:w-11 group-hover:bg-(--accent)"
                  }`}
                />
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};
