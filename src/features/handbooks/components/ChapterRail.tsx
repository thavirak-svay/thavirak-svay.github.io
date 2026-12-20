"use client";

import type { ReactNode } from "react";
import type { TocItem } from "../types";

interface ChapterRailProps {
  toc: TocItem[];
  activeId: string;
  onSelect: (id: string) => void;
}

const name = (item: TocItem) => item.shortLabel ?? item.label;

/** Wide screens: the parts of the chapter you are reading, by name, plus the chapters either side. */
export function ChapterRail({ toc, activeId, onSelect }: ChapterRailProps) {
  const chapters = toc.filter((item) => item.level === 2);
  const activeIndex = toc.findIndex((item) => item.id === activeId);
  const chapter =
    toc
      .slice(0, activeIndex + 1)
      .filter((item) => item.level === 2)
      .at(-1) ?? chapters[0];
  if (!chapter) return null;

  const after = toc.slice(toc.indexOf(chapter) + 1);
  const end = after.findIndex((item) => item.level < 3);
  const parts = end === -1 ? after : after.slice(0, end);
  // Roadmap and Summary have no parts: list the chapters instead.
  const items = parts.length ? parts : chapters;
  const at = chapters.indexOf(chapter);
  const prev = chapters[at - 1];
  const next = chapters[at + 1];

  const link = (
    item: TocItem,
    className: string,
    text: ReactNode = name(item)
  ) => (
    <a
      key={item.id}
      href={`#${item.id}`}
      className={className}
      aria-current={item.id === activeId ? "location" : undefined}
      onClick={() => onSelect(item.id)}
    >
      {text}
    </a>
  );

  return (
    <aside className="chapter-rail" aria-label="In this chapter">
      {link(
        chapter,
        "chapter-rail__title",
        <>
          {chapter.number && (
            <span className="chapter-rail__num">{chapter.number}</span>
          )}
          {name(chapter)}
        </>
      )}
      <nav className="chapter-rail__list">
        {items.map((item) =>
          link(
            item,
            `chapter-rail__link${item.id === activeId || item.id === chapter.id ? " is-active" : ""}`
          )
        )}
      </nav>
      {(prev || next) && (
        <div className="chapter-rail__step">
          {prev && link(prev, "", `‹ ${name(prev)}`)}
          {next && link(next, "", `${name(next)} ›`)}
        </div>
      )}
    </aside>
  );
}
