"use client";

import type { ReactNode } from "react";
import type { HandbookMeta } from "../types";
import { useActiveHeading } from "../hooks/useActiveHeading";
import { ChapterRail } from "./ChapterRail";
import { HandbooksTopNav } from "./HandbooksTopNav";
import { SmartFloatingToc } from "./SmartFloatingToc";

interface HandbookShellProps {
  handbook: HandbookMeta;
  children: ReactNode;
}

export function HandbookShell({ handbook, children }: HandbookShellProps) {
  const { activeId, selectHeading } = useActiveHeading(handbook.toc);

  return (
    <>
      <HandbooksTopNav
        activeHandbook={handbook}
        activeHeadingId={activeId}
        onSelectHeading={selectHeading}
      />
      <SmartFloatingToc
        toc={handbook.toc}
        activeId={activeId}
        onSelect={selectHeading}
      />
      <ChapterRail
        toc={handbook.toc}
        activeId={activeId}
        onSelect={selectHeading}
      />
      {children}
    </>
  );
}
