import type { Metadata } from "next";
import { HANDBOOKS } from "@/features/handbooks/registry";

export const metadata: Metadata = {
  title: "Handbooks",
  robots: { index: false, follow: true },
};

const paths = HANDBOOKS.map((book) => `/handbooks/${book.slug}/`);
const openRandom = `(p=>location.replace(p[Math.floor(Math.random()*p.length)]))(${JSON.stringify(paths)})`;

// Opens a random handbook. Links on the site skip this page; it serves typed and shared addresses.
export default function HandbooksIndexPage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: openRandom }} />
      <noscript>
        <main className="container">
          <h1>Handbooks</h1>
          <ul>
            {HANDBOOKS.map((book) => (
              <li key={book.slug}>
                <a href={`/handbooks/${book.slug}/`}>{book.title}</a>
              </li>
            ))}
          </ul>
        </main>
      </noscript>
    </>
  );
}
