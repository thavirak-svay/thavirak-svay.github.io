"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BookOpenIcon, ChevronIcon, DownloadIcon, SearchIcon } from "./Icons";
import { HANDBOOKS } from "../registry";
import type { HandbookMeta } from "../types";
import { HandbooksSearchPalette } from "./HandbooksSearchPalette";
import { NavGlyphs } from "./NavGlyphs";

interface HandbooksTopNavProps {
  activeHandbook: HandbookMeta;
  activeHeadingId: string;
  onSelectHeading: (id: string) => void;
}

// px of scrolling over which the bar's edge, then its moving background, build up
const EDGE_IN = 320;
const LIVE_IN = 480;

const subscribeNoop = () => () => {};
const getIsMacSnapshot = () => {
  const platform =
    (navigator as Navigator & { userAgentData?: { platform?: string } })
      .userAgentData?.platform ??
    navigator.platform ??
    "";
  return /mac|iphone|ipad|ipod/i.test(platform);
};
const getIsMacServerSnapshot = () => true;

export function HandbooksTopNav({
  activeHandbook,
  activeHeadingId,
  onSelectHeading,
}: HandbooksTopNavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [pastArt, setPastArt] = useState(false);
  const isMac = useSyncExternalStore(
    subscribeNoop,
    getIsMacSnapshot,
    getIsMacServerSnapshot
  );
  const navRef = useRef<HTMLElement>(null);
  const searchBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    const art = document.querySelector(".hero__glyphs");
    if (!nav || !art) return;
    // set on the element, not in state: these change on every scroll frame
    const onScroll = () => {
      const past = nav.offsetHeight - art.getBoundingClientRect().bottom;
      nav.style.setProperty("--scrolled", String(window.scrollY / EDGE_IN));
      nav.style.setProperty("--past-art", String(past / LIVE_IN));
      setPastArt(past > 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const bookIndex = HANDBOOKS.findIndex((b) => b.slug === activeHandbook.slug);
  const prevBook = HANDBOOKS.at(bookIndex - 1) ?? activeHandbook;
  const nextBook =
    HANDBOOKS[(bookIndex + 1) % HANDBOOKS.length] ?? activeHandbook;

  const majorSections = activeHandbook.toc.filter(
    (item) => item.level === 2 && item.number
  );

  // Global keyboard shortcuts: Cmd/Ctrl+K or "/" opens search palette
  useEffect(() => {
    const handleGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setDrawerOpen(false);
        setSearchOpen((prev) => !prev);
        return;
      }

      if (
        event.key === "/" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        const target = event.target as HTMLElement | null;
        const isTypingTarget =
          target instanceof HTMLInputElement ||
          target instanceof HTMLTextAreaElement ||
          target?.isContentEditable;
        if (isTypingTarget || searchOpen) return;

        event.preventDefault();
        setDrawerOpen(false);
        setSearchOpen(true);
      }
    };

    document.addEventListener("keydown", handleGlobalKeyDown);
    return () => document.removeEventListener("keydown", handleGlobalKeyDown);
  }, [searchOpen]);

  // Close mobile drawer on outside click or Escape
  useEffect(() => {
    if (!drawerOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setDrawerOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };

    document.addEventListener("click", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [drawerOpen]);

  const handlePrint = () => {
    window.print();
  };

  const handleSectionClick = (id: string) => {
    onSelectHeading(id);
    setDrawerOpen(false);
  };

  const openSearch = () => {
    setDrawerOpen(false);
    setSearchOpen(true);
  };

  const activeMajorId = (() => {
    if (majorSections.some((s) => s.id === activeHeadingId)) {
      return activeHeadingId;
    }
    const match = activeHeadingId.match(/^(sec-\d+)-/);
    return match ? match[1] : "";
  })();

  return (
    <>
      <nav
        className={`nav${drawerOpen ? " is-open" : ""}`}
        ref={navRef}
        aria-label="Handbooks navigation"
      >
        <NavGlyphs active={pastArt} />
        <div className="nav__inner">
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/handbooks/" className="wordmark">
            <span className="wordmark__ring" aria-hidden="true" />
            <span className="wordmark__label">Handbooks</span>
          </a>

          {/* Direct 1-click list of all handbooks */}
          <div
            className="nav__links"
            role="navigation"
            aria-label="All handbooks"
          >
            {HANDBOOKS.map((book) => {
              const isActive = book.slug === activeHandbook.slug;
              return (
                <a
                  key={book.slug}
                  href={`/handbooks/${book.slug}/`}
                  className={isActive ? "is-active" : undefined}
                  aria-current={isActive ? "page" : undefined}
                >
                  {isActive && <span className="nav__pill" />}
                  {book.shortTitle}
                </a>
              );
            })}
          </div>

          {/* Phones: step through handbooks, wrapping around */}
          <div
            className="nav__book-switch"
            role="group"
            aria-label="Switch handbook"
          >
            <a
              href={`/handbooks/${prevBook.slug}/`}
              aria-label={`Previous handbook: ${prevBook.title}`}
            >
              <ChevronIcon direction="left" size={16} aria-hidden="true" />
            </a>
            <span aria-current="page">{activeHandbook.shortTitle}</span>
            <a
              href={`/handbooks/${nextBook.slug}/`}
              aria-label={`Next handbook: ${nextBook.title}`}
            >
              <ChevronIcon direction="right" size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="nav__actions">
            <button
              ref={searchBtnRef}
              type="button"
              className="nav__search-btn"
              aria-label="Search handbooks and topics"
              aria-keyshortcuts="Meta+K Control+K Slash"
              onClick={openSearch}
            >
              <SearchIcon
                size={12}
                className="nav__search-icon"
                aria-hidden="true"
              />
              <span className="nav__search-label">Search</span>
              <kbd className="nav__search-kbd">{isMac ? "⌘K" : "Ctrl K"}</kbd>
            </button>

            <button
              type="button"
              className="btn btn--clear nav__menu-btn"
              aria-expanded={drawerOpen}
              aria-controls="handbooksMobileDrawer"
              onClick={(event) => {
                event.stopPropagation();
                setDrawerOpen((prev) => !prev);
              }}
            >
              {drawerOpen ? "Close" : "Menu"}
            </button>

            <button
              type="button"
              className="btn btn--accent btn--icon"
              aria-label="Print or save PDF"
              title="Print / Save PDF"
              onClick={handlePrint}
            >
              <DownloadIcon size={13} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mobile Drawer (<= 640px) */}
        <div
          id="handbooksMobileDrawer"
          className={`nav__drawer${drawerOpen ? " is-open" : ""}`}
          aria-label="Handbooks and sections menu"
        >
          <button
            type="button"
            className="nav__drawer-search"
            onClick={openSearch}
          >
            <SearchIcon size={15} aria-hidden="true" />
            <span>Search all handbooks &amp; sections...</span>
            <kbd>⌘K</kbd>
          </button>

          <div className="nav__drawer-group">
            <div className="nav__drawer-label">
              Handbooks ({HANDBOOKS.length})
            </div>
            <div className="nav__drawer-grid">
              {HANDBOOKS.map((book) => {
                const isActive = book.slug === activeHandbook.slug;
                return (
                  <a
                    key={book.slug}
                    href={`/handbooks/${book.slug}/`}
                    className={isActive ? "is-active" : undefined}
                    onClick={() => setDrawerOpen(false)}
                  >
                    <BookOpenIcon
                      size={14}
                      className="nav__drawer-icon"
                      aria-hidden="true"
                    />
                    {book.title}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="nav__drawer-group">
            <div className="nav__drawer-label">In {activeHandbook.title}</div>
            <div className="nav__drawer-grid">
              {majorSections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={
                    activeMajorId === section.id ? "is-active" : undefined
                  }
                  onClick={() => handleSectionClick(section.id)}
                >
                  <span>{section.number}</span>
                  {section.shortLabel ?? section.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <HandbooksSearchPalette
        isOpen={searchOpen}
        onClose={() => {
          setSearchOpen(false);
          requestAnimationFrame(() => searchBtnRef.current?.focus());
        }}
        activeHandbook={activeHandbook}
        onSelectLocalHeading={onSelectHeading}
      />
    </>
  );
}
