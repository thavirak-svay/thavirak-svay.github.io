import type { HandbookMeta, TocItem } from "../types";

export interface HandbookSearchHit {
  type: "handbook";
  key: string;
  handbook: HandbookMeta;
  score: number;
  matchedTag?: string;
}

export interface SectionSearchHit {
  type: "section";
  key: string;
  handbook: HandbookMeta;
  section: TocItem;
  score: number;
  matchedKeyword?: string;
}

export type SearchHit = HandbookSearchHit | SectionSearchHit;

export interface SearchResults {
  handbooks: HandbookSearchHit[];
  sections: SectionSearchHit[];
}

function normalize(value: string): string {
  return value.toLowerCase().trim();
}

function matchesAllTokens(haystack: string, tokens: string[]): boolean {
  return tokens.every((token) => haystack.includes(token));
}

export function searchHandbooks(
  handbooks: HandbookMeta[],
  rawQuery: string,
  categoryFilter?: string
): SearchResults {
  const filteredBooks =
    categoryFilter && categoryFilter !== "All"
      ? handbooks.filter((book) => book.category === categoryFilter)
      : handbooks;

  const query = normalize(rawQuery);
  if (!query) {
    return {
      handbooks: filteredBooks.map((handbook) => ({
        type: "handbook",
        key: `book:${handbook.slug}`,
        handbook,
        score: 1,
      })),
      sections: [],
    };
  }

  const tokens = query.split(/\s+/).filter(Boolean);
  const handbookHits: HandbookSearchHit[] = [];
  const sectionHits: SectionSearchHit[] = [];

  for (const handbook of filteredBooks) {
    const titleNorm = normalize(handbook.title);
    const shortNorm = normalize(handbook.shortTitle);
    const catNorm = normalize(handbook.category);
    const descNorm = normalize(handbook.description);
    const tagsNorm = handbook.tags.map(normalize);
    const combinedBook = `${titleNorm} ${shortNorm} ${catNorm} ${tagsNorm.join(" ")} ${descNorm}`;

    if (matchesAllTokens(combinedBook, tokens)) {
      let score = 10;
      if (titleNorm === query || shortNorm === query) score += 100;
      else if (titleNorm.startsWith(query) || shortNorm.startsWith(query))
        score += 60;
      else if (titleNorm.includes(query)) score += 40;

      const matchedTag = handbook.tags.find((tag) =>
        tokens.some((t) => normalize(tag).includes(t))
      );
      if (matchedTag) score += 20;

      handbookHits.push({
        type: "handbook",
        key: `book:${handbook.slug}`,
        handbook,
        score,
        matchedTag,
      });
    }

    for (const section of handbook.toc) {
      if (section.level === 1) continue;

      const labelNorm = normalize(section.label);
      const shortSecNorm = normalize(section.shortLabel ?? "");
      const keywords = section.keywords ?? [];
      const keywordsNorm = keywords.map(normalize);
      const combinedSection = `${section.number ?? ""} ${labelNorm} ${shortSecNorm} ${keywordsNorm.join(" ")} ${shortNorm}`;

      if (!matchesAllTokens(combinedSection, tokens)) continue;

      let score = section.level === 2 ? 15 : 10;
      if (labelNorm.includes(query) || shortSecNorm.includes(query)) {
        score += 50;
      } else if (tokens.every((t) => labelNorm.includes(t))) {
        score += 35;
      }

      const matchedKeyword = keywords.find((kw) =>
        tokens.some((t) => normalize(kw).includes(t))
      );
      if (matchedKeyword) score += 20;

      sectionHits.push({
        type: "section",
        key: `sec:${handbook.slug}:${section.id}`,
        handbook,
        section,
        score,
        matchedKeyword,
      });
    }
  }

  handbookHits.sort((a, b) => b.score - a.score);
  sectionHits.sort((a, b) => b.score - a.score);

  return {
    handbooks: handbookHits,
    sections: sectionHits.slice(0, 14),
  };
}
