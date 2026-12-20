"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { TocItem } from "../types";

interface SmartFloatingTocProps {
  toc: TocItem[];
  activeId: string;
  onSelect: (id: string) => void;
}

export function SmartFloatingToc({
  toc,
  activeId,
  onSelect,
}: SmartFloatingTocProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const shouldUseHover = (event: React.PointerEvent<HTMLElement>) =>
    event.pointerType === "mouse" && window.innerWidth > 960;

  const handlePointerEnter = (event: React.PointerEvent<HTMLElement>) => {
    if (!shouldUseHover(event)) return;
    clearCloseTimer();
    setIsOpen(true);
  };

  const handlePointerLeave = (event: React.PointerEvent<HTMLElement>) => {
    if (!shouldUseHover(event)) return;
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
    }, 160);
  };

  const handleToggle = () => {
    clearCloseTimer();
    setIsOpen((prev) => !prev);
  };

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen]);

  useEffect(() => {
    return () => clearCloseTimer();
  }, [clearCloseTimer]);

  useEffect(() => {
    if (!isOpen || !scrollAreaRef.current) return;
    const container = scrollAreaRef.current;
    const activeLink = container.querySelector<HTMLElement>(
      `[data-toc-id="${activeId}"]`
    );
    if (!activeLink) return;

    const itemTop = activeLink.offsetTop;
    const itemBottom = itemTop + activeLink.offsetHeight;
    const viewTop = container.scrollTop;
    const viewBottom = viewTop + container.clientHeight;

    if (itemTop < viewTop + 24 || itemBottom > viewBottom - 24) {
      const target =
        itemTop - container.clientHeight / 2 + activeLink.offsetHeight / 2;
      container.scrollTo({ top: Math.max(0, target) });
    }
  }, [isOpen, activeId]);

  const handleNavigate = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    onSelect(id);

    if (id === "top") {
      window.scrollTo({ top: 0 });
    } else {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ block: "start" });
      }
    }

    window.history.replaceState(null, "", `#${id}`);

    if (
      window.innerWidth <= 960 ||
      !window.matchMedia("(hover: hover)").matches
    ) {
      setIsOpen(false);
    }
  };

  return (
    <aside
      ref={containerRef}
      className={`hb-toc${isOpen ? " hb-toc--open" : ""}`}
      aria-label="Handbook outline navigation"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      {/* Collapsed vertical minimap tick rail (desktop) */}
      <button
        type="button"
        className="hb-toc__rail"
        aria-label="Open handbook table of contents"
        aria-expanded={isOpen}
        aria-controls="hbFloatingTocPanel"
        onClick={handleToggle}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) {
            setIsOpen(true);
          }
        }}
      >
        {toc.map((item) => {
          const isActive = item.id === activeId;
          return (
            <span
              key={item.id}
              aria-hidden="true"
              className={`hb-toc__tick hb-toc__tick--l${item.level}${
                isActive ? " is-active" : ""
              }`}
            />
          );
        })}
      </button>

      {/* Compact mobile floating trigger (<= 960px) */}
      <button
        type="button"
        className="hb-toc-mobile-fab"
        aria-label="Toggle handbook outline"
        aria-expanded={isOpen}
        aria-controls="hbFloatingTocPanel"
        onClick={handleToggle}
      >
        <span className="hb-toc-mobile-fab__bars" aria-hidden="true">
          <span style={{ width: 14 }} />
          <span style={{ width: 10 }} />
          <span style={{ width: 12 }} />
        </span>
      </button>

      {/* Expanded scrollable floating TOC panel */}
      <div
        id="hbFloatingTocPanel"
        className="hb-toc__panel"
        role="region"
        aria-label="Table of contents"
      >
        <div className="hb-toc__scroll" ref={scrollAreaRef}>
          <ul className="hb-toc__list">
            {toc.map((item) => {
              const isActive = item.id === activeId;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    data-toc-id={item.id}
                    className={`hb-toc__link hb-toc__link--l${item.level}${
                      isActive ? " is-active" : ""
                    }`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={(e) => handleNavigate(e, item.id)}
                  >
                    {item.number ? (
                      <span className="hb-toc__num">{item.number}.</span>
                    ) : null}
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </aside>
  );
}
