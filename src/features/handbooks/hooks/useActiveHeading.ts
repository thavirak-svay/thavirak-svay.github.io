"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { TocItem } from "../types";

const ACTIVATION_OFFSET_PX = 128;

export function useActiveHeading(toc: TocItem[]) {
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? "top");
  const manualLockUntilRef = useRef<number>(0);

  const selectHeading = useCallback((id: string) => {
    setActiveId(id);
    manualLockUntilRef.current = performance.now() + 650;
  }, []);

  useEffect(() => {
    if (!toc.length) return;

    let rafId: number | null = null;

    const computeActive = () => {
      rafId = null;
      if (performance.now() < manualLockUntilRef.current) return;

      const scrollY = window.scrollY;
      if (scrollY < 48) {
        setActiveId(toc[0].id);
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        setActiveId(toc[toc.length - 1].id);
        return;
      }

      let current = toc[0].id;
      for (const item of toc) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= ACTIVATION_OFFSET_PX) {
          current = item.id;
        } else {
          break;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(computeActive);
    };

    computeActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [toc]);

  return { activeId, selectHeading };
}
