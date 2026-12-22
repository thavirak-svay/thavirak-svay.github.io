// Measures handbook reading time from the built pages: npm run build && npm run reading-time
// Copy the result into readingTimeMinutes in src/features/handbooks/registry.ts.
import { readdirSync, readFileSync } from "node:fs";

// Average adult silent reading of English non-fiction, 190 studies (Brysbaert 2019)
const WORDS_PER_MINUTE = 238;

const pages = readdirSync("out/handbooks", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => `out/handbooks/${entry.name}/index.html`);
if (!pages.length)
  throw new Error("No handbooks in out/. Run the build first.");

for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0];
  if (!main) {
    if (html.includes('http-equiv="refresh"')) continue; // old address that redirects
    throw new Error(`No <main> in ${page}`);
  }
  const diagrams =
    main.match(/<svg[^>]*>(?:(?!<\/svg>)[\s\S])*<text[\s\S]*?<\/svg>/g) ?? [];
  const words = main
    .replace(/<(script|style|svg)\b[\s\S]*?<\/\1>/g, " ")
    .replace(/<div class="scroll-hint">.*?<\/div>/g, " ")
    .replace(/<!--.*?-->/g, "")
    .replace(/<\/?(?:b|strong|em|i|code|sup|sub|a|span)\b[^>]*>/g, "")
    .replace(/<[^>]+>/g, " ")
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  // 12s for the first diagram, 11s for the second, down to 3s
  const seconds = diagrams.reduce((sum, _, i) => sum + Math.max(3, 12 - i), 0);
  const minutes = words / WORDS_PER_MINUTE + seconds / 60;
  console.log(
    `${page.split("/").at(-2)}: ${Math.round(minutes)} min (${words} words, ${diagrams.length} diagrams, ${minutes.toFixed(1)} exact)`
  );
}
