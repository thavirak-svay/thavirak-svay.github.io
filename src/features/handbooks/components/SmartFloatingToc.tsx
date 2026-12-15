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

  const handleMouseEnter = () => {
    clearCloseTimer();
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setIsOpen(false);
    }, 160);
  };

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const onPointerDown = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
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
      container.scrollTo({
        top: Math.max(0, target),
        behavior: "smooth",
      });
    }
  }, [isOpen, activeId]);

  const handleNavigate = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    event.preventDefault();
    onSelect(id);

    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }

    window.history.replaceState(null, "", `#${id}`);

    if (window.innerWidth <= 960) {
      setIsOpen(false);
    }
  };

  const activeItem = toc.find((item) => item.id === activeId);
  const mobileBadgeLabel = activeItem?.number ?? "TOC";

  return (
    <aside
      ref={containerRef}
      className={`hb-toc${isOpen ? " hb-toc--open" : ""}`}
      aria-label="Handbook outline navigation"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Collapsed vertical minimap tick rail (desktop) */}
      <button
        type="button"
        className="hb-toc__rail"
        aria-label="Open handbook table of contents"
        aria-expanded={isOpen}
        aria-controls="hbFloatingTocPanel"
        onClick={() => setIsOpen((prev) => !prev)}
        onFocus={() => setIsOpen(true)}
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
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="hb-toc-mobile-fab__bars" aria-hidden="true">
          <span style={{ width: 14 }} />
          <span style={{ width: 10 }} />
          <span style={{ width: 12 }} />
        </span>
        <span className="num">{mobileBadgeLabel}</span>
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
