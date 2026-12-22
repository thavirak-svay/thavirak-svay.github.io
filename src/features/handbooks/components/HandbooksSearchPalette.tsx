"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpenIcon,
  CheckIcon,
  ClockIcon,
  CornerDownLeftIcon,
  HashIcon,
  SearchIcon,
  XIcon,
} from "./Icons";
import { HANDBOOKS, getHandbookCategories } from "../registry";
import type { HandbookMeta } from "../types";
import { searchHandbooks, type SearchHit } from "../utils/searchHandbooks";

interface HandbooksSearchPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  activeHandbook: HandbookMeta;
  onSelectLocalHeading: (id: string) => void;
}

export function HandbooksSearchPalette({
  isOpen,
  onClose,
  activeHandbook,
  onSelectLocalHeading,
}: HandbooksSearchPaletteProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(() => {
    const unique = getHandbookCategories();
    return unique.length > 1 ? ["All", ...unique] : [];
  }, []);

  const hasQuery = query.trim().length > 0;

  const { handbookHits, sectionHits, flatHits } = useMemo(() => {
    if (!hasQuery) {
      const books = searchHandbooks(HANDBOOKS, "", category).handbooks;
      const quickSections: SearchHit[] = activeHandbook.toc
        .filter((item) => item.level === 2 && item.number)
        .map((section) => ({
          type: "section" as const,
          key: `quick:${activeHandbook.slug}:${section.id}`,
          handbook: activeHandbook,
          section,
          score: 1,
        }));

      return {
        handbookHits: books,
        sectionHits: quickSections,
        flatHits: [...books, ...quickSections] as SearchHit[],
      };
    }

    const res = searchHandbooks(HANDBOOKS, query, category);
    return {
      handbookHits: res.handbooks,
      sectionHits: res.sections,
      flatHits: [...res.handbooks, ...res.sections] as SearchHit[],
    };
  }, [hasQuery, query, category, activeHandbook]);

  const activeIndex =
    flatHits.length > 0 ? Math.min(selectedIndex, flatHits.length - 1) : -1;

  const navigateToHit = useCallback(
    (hit: SearchHit) => {
      onClose();

      if (hit.type === "handbook") {
        if (hit.handbook.slug === activeHandbook.slug) {
          window.scrollTo({ top: 0 });
          window.history.replaceState(null, "", `#top`);
          onSelectLocalHeading("top");
        } else {
          window.location.assign(`/handbooks/${hit.handbook.slug}/`);
        }
        return;
      }

      if (hit.handbook.slug === activeHandbook.slug) {
        onSelectLocalHeading(hit.section.id);
        const target = document.getElementById(hit.section.id);
        if (target) {
          target.scrollIntoView({ block: "start" });
        }
        window.history.replaceState(null, "", `#${hit.section.id}`);
      } else {
        window.location.assign(
          `/handbooks/${hit.handbook.slug}/#${hit.section.id}`
        );
      }
    },
    [activeHandbook.slug, onClose, onSelectLocalHeading]
  );

  // Focus input on open and lock background scroll
  useEffect(() => {
    if (!isOpen) return;

    const raf = window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.cancelAnimationFrame(raf);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Scroll highlighted result row into view inside the palette list
  useEffect(() => {
    if (!isOpen || activeIndex < 0 || !listRef.current) return;
    const activeEl = listRef.current.querySelector<HTMLElement>(
      `[data-palette-index="${activeIndex}"]`
    );
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [isOpen, activeIndex]);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }

    if (!flatHits.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % flatHits.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setSelectedIndex(
        (prev) => (prev - 1 + flatHits.length) % flatHits.length
      );
    } else if (event.key === "Enter") {
      event.preventDefault();
      const targetHit = flatHits[activeIndex];
      if (targetHit) navigateToHit(targetHit);
    }
  };

  return (
    <div
      className="hb-palette-backdrop"
      role="presentation"
      inert={!isOpen}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="hb-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Search and browse handbooks"
        onKeyDown={handleKeyDown}
      >
        {/* Search Input Header */}
        <div className="hb-palette__head">
          <SearchIcon
            size={17}
            className="hb-palette__search-icon"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            className="hb-palette__input"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Search handbooks, sections, algorithms, topics..."
            aria-label="Search handbooks and sections"
            autoComplete="off"
            spellCheck={false}
          />
          {hasQuery ? (
            <button
              type="button"
              className="hb-palette__clear"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                setSelectedIndex(0);
                inputRef.current?.focus();
              }}
            >
              <XIcon size={15} />
            </button>
          ) : null}
          <button
            type="button"
            className="hb-palette__esc"
            onClick={onClose}
            aria-label="Close search"
          >
            ESC
          </button>
        </div>

        {/* Category Filter Pills (appears automatically when 2+ categories exist) */}
        {categories.length > 0 ? (
          <div
            className="hb-palette__cats"
            role="tablist"
            aria-label="Filter handbooks by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                className={`hb-palette__cat${
                  category === cat ? " is-active" : ""
                }`}
                onClick={() => {
                  setCategory(cat);
                  setSelectedIndex(0);
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        ) : null}

        {/* Results Body */}
        <div className="hb-palette__body" ref={listRef}>
          {flatHits.length === 0 ? (
            <div className="hb-palette__empty">
              <p>
                No handbooks or topics match <code>{query.trim()}</code>.
              </p>
              <button
                type="button"
                className="btn btn--clear"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                  setSelectedIndex(0);
                  inputRef.current?.focus();
                }}
              >
                Clear search
              </button>
            </div>
          ) : (
            <>
              {handbookHits.length > 0 ? (
                <div className="hb-palette__group">
                  <div className="hb-palette__group-label">
                    {hasQuery
                      ? `Handbooks (${handbookHits.length})`
                      : `All Handbooks (${handbookHits.length})`}
                  </div>
                  <div className="hb-palette__items">
                    {handbookHits.map((hit, idx) => {
                      const isSelected = idx === activeIndex;
                      const isCurrent =
                        hit.handbook.slug === activeHandbook.slug;

                      return (
                        <button
                          key={hit.key}
                          type="button"
                          data-palette-index={idx}
                          className={`hb-palette__item hb-palette__item--book${
                            isSelected ? " is-selected" : ""
                          }`}
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={() => navigateToHit(hit)}
                        >
                          <span
                            className="hb-palette__item-icon"
                            aria-hidden="true"
                          >
                            <BookOpenIcon size={16} />
                          </span>
                          <span className="hb-palette__item-main">
                            <span className="hb-palette__item-title-row">
                              <span className="hb-palette__item-title">
                                {hit.handbook.title}
                              </span>
                              <span className="hb-palette__item-cat">
                                {hit.handbook.category}
                              </span>
                              {isCurrent ? (
                                <span className="hb-palette__item-current">
                                  <CheckIcon size={12} aria-hidden="true" />
                                  Viewing
                                </span>
                              ) : null}
                            </span>
                            <span className="hb-palette__item-desc">
                              {hit.handbook.description}
                            </span>
                          </span>
                          <span
                            className="hb-palette__item-meta num"
                            title={`Approximately ${hit.handbook.readingTimeMinutes} min read`}
                          >
                            <ClockIcon size={13} aria-hidden="true" />
                            <span>~{hit.handbook.readingTimeMinutes} min</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {sectionHits.length > 0 ? (
                <div className="hb-palette__group">
                  <div className="hb-palette__group-label">
                    {hasQuery
                      ? `Matching Sections & Topics (${sectionHits.length})`
                      : `Jump to Section in ${activeHandbook.shortTitle}`}
                  </div>
                  <div className="hb-palette__items">
                    {sectionHits.map((hit, i) => {
                      if (hit.type !== "section") return null;
                      const flatIdx = handbookHits.length + i;
                      const isSelected = flatIdx === activeIndex;

                      return (
                        <button
                          key={hit.key}
                          type="button"
                          data-palette-index={flatIdx}
                          className={`hb-palette__item${
                            isSelected ? " is-selected" : ""
                          }`}
                          onMouseEnter={() => setSelectedIndex(flatIdx)}
                          onClick={() => navigateToHit(hit)}
                        >
                          <span
                            className="hb-palette__item-icon hb-palette__item-icon--sec"
                            aria-hidden="true"
                          >
                            {hit.section.number ? (
                              <span className="num">{hit.section.number}</span>
                            ) : (
                              <HashIcon size={14} />
                            )}
                          </span>
                          <span className="hb-palette__item-main">
                            <span className="hb-palette__item-title-row">
                              <span className="hb-palette__item-title">
                                {hit.section.label}
                              </span>
                              {hit.matchedKeyword ? (
                                <span className="hb-palette__item-kw">
                                  {hit.matchedKeyword}
                                </span>
                              ) : null}
                            </span>
                            {hasQuery ? (
                              <span className="hb-palette__item-sub">
                                {hit.handbook.title}
                              </span>
                            ) : null}
                          </span>
                          <span
                            className="hb-palette__item-enter"
                            aria-hidden="true"
                          >
                            <CornerDownLeftIcon size={14} />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </>
          )}
        </div>

        {/* Keyboard Hints Footer */}
        <div className="hb-palette__foot">
          <div className="hb-palette__hints">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> navigate
            </span>
            <span>
              <kbd>↵</kbd> open
            </span>
            <span>
              <kbd>esc</kbd> close
            </span>
          </div>
          <span className="hb-palette__count num">
            {HANDBOOKS.length}{" "}
            {HANDBOOKS.length === 1 ? "handbook" : "handbooks"}
          </span>
        </div>
      </div>
    </div>
  );
}
