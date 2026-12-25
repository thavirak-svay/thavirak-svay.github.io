"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { SwipeIcon } from "./Icons";

/** A box that scrolls sideways, with a swipe icon above it on small screens until the reader swipes. */
export function Scroller({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [fits, setFits] = useState(false);
  const [swiped, setSwiped] = useState(false);

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const ro = new ResizeObserver(() =>
      setFits(box.scrollWidth <= box.clientWidth + 1)
    );
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      <div
        className={`scroll-hint${swiped ? " is-swiped" : ""}`}
        hidden={fits}
        aria-hidden="true"
      >
        <SwipeIcon size={24} />
      </div>
      <div
        ref={ref}
        className={className}
        onScroll={(e) => setSwiped(e.currentTarget.scrollLeft > 8)}
      >
        {children}
      </div>
    </>
  );
}
