export interface TocItem {
  id: string;
  label: string;
  shortLabel?: string;
  number?: string;
  level: 1 | 2 | 3;
  keywords?: string[];
}

export interface HandbookMeta {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  readingTimeMinutes: number;
  tags: string[];
  description: string;
  toc: TocItem[];
}
