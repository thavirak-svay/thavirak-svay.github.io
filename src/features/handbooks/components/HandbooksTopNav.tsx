"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { BookOpenIcon, DownloadIcon, SearchIcon } from "./Icons";
import { HANDBOOKS } from "../registry";
import type { HandbookMeta } from "../types";
import { HandbooksSearchPalette } from "./HandbooksSearchPalette";

interface HandbooksTopNavProps {
  activeHandbook: HandbookMeta;
  activeHeadingId: string;
  onSelectHeading: (id: string) => void;
}

export function HandbooksTopNav({
  activeHandbook,
  activeHeadingId,
  onSelectHeading,
}: HandbooksTopNavProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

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
      <nav className="nav" ref={navRef} aria-label="Handbooks navigation">
        <div className="nav__inner">
          <Link href="/handbooks" className="wordmark">
            <span className="wordmark__ring" aria-hidden="true" />
            Handbooks
          </Link>

          {/* Direct 1-click list of all handbooks */}
          <div
            className="nav__links"
            role="navigation"
            aria-label="All handbooks"
          >
            {HANDBOOKS.map((book) => {
              const isActive = book.slug === activeHandbook.slug;
              return (
                <Link
                  key={book.slug}
                  href={`/handbooks/${book.slug}`}
                  className={isActive ? "is-active" : undefined}
                  aria-current={isActive ? "page" : undefined}
                >
                  {book.shortTitle}
                </Link>
              );
            })}
          </div>

          <div className="nav__actions">
            <button
              type="button"
              className="nav__search-btn"
              aria-label="Search handbooks and topics"
              aria-keyshortcuts="Meta+K Control+K Slash"
              onClick={openSearch}
            >
              <SearchIcon
                size={14}
                className="nav__search-icon"
                aria-hidden="true"
              />
              <span className="nav__search-label">Search</span>
              <kbd className="nav__search-kbd">⌘K</kbd>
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
              <DownloadIcon size={16} aria-hidden="true" />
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
                  <Link
                    key={book.slug}
                    href={`/handbooks/${book.slug}`}
                    className={isActive ? "is-active" : undefined}
                    onClick={() => setDrawerOpen(false)}
                  >
                    <BookOpenIcon
                      size={14}
                      className="nav__drawer-icon"
                      aria-hidden="true"
                    />
                    {book.title}
                  </Link>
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
        onClose={() => setSearchOpen(false)}
        activeHandbook={activeHandbook}
        onSelectLocalHeading={onSelectHeading}
      />
    </>
  );
}
