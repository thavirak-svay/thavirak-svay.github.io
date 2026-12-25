"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react";
import { SwipeIcon } from "./Icons";

/**
 * A box that scrolls sideways, with a thin scroll bar beneath on small screens (iOS cannot style its own).
 * The first one on the page also gets a swipe icon, until the reader swipes it.
 */
export function Scroller({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [first, setFirst] = useState(false);
  const [swiped, setSwiped] = useState(false);
  // almost every box is wide on a phone, so the bar is there from the start and the page does not jump
  const [wide, setWide] = useState(true);

  const measure = () => {
    const box = ref.current;
    if (!box) return;
    const hidden = box.scrollWidth - box.clientWidth;
    setWide(hidden > 1);
    box.toggleAttribute("data-wide", hidden > 1);
    // boxes are measured in page order, so any earlier one is already marked
    const isFirst = document.querySelector("[data-wide]") === box;
    // not after a link to a chapter: the page is jumping there, and the icon would push the text down
    setFirst((was) => isFirst && (was || !location.hash));
    if (box.scrollLeft > 8) setSwiped(true);
    const bar = box.parentElement!.style;
    bar.setProperty(
      "--bar-size",
      `${(box.clientWidth / box.scrollWidth) * 100}%`
    );
    bar.setProperty("--bar-at", `${(box.scrollLeft / box.scrollWidth) * 100}%`);
  };

  const drag = (e: PointerEvent<HTMLDivElement>) => {
    const box = ref.current;
    if (!box || !e.buttons) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const track = e.currentTarget.getBoundingClientRect();
    const at = (e.clientX - track.left) / track.width;
    box.scrollLeft = at * box.scrollWidth - box.clientWidth / 2;
  };

  useEffect(() => {
    const box = ref.current;
    if (!box) return;
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    // the content can grow on its own, such as when a font arrives
    if (box.firstElementChild) ro.observe(box.firstElementChild);
    return () => ro.disconnect();
  }, []);

  return (
    <>
      {first && (
        <div
          className={`scroll-hint${swiped ? " is-swiped" : ""}`}
          aria-hidden="true"
        >
          <SwipeIcon size={24} />
        </div>
      )}
      <div className={className}>
        <div ref={ref} className="scroll-box" onScroll={measure}>
          {children}
        </div>
        <div
          className="scroll-bar"
          hidden={!wide}
          aria-hidden="true"
          onPointerDown={drag}
          onPointerMove={drag}
        />
      </div>
    </>
  );
}
