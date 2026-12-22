import type { Metadata, Viewport } from "next";
import { Farro, Funnel_Sans, Google_Sans_Code } from "next/font/google";
import "./globals.css";
import { RandomHandbookLinks } from "@/features/handbooks/components/RandomHandbookLinks";
import { HANDBOOKS } from "@/features/handbooks/registry";
import { experienceYears, profile } from "@/features/portfolio";

const farro = Farro({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-farro",
});

const funnelSans = Funnel_Sans({
  subsets: ["latin"],
  variable: "--font-funnel-sans",
});

const googleSansCode = Google_Sans_Code({
  subsets: ["latin"],
  variable: "--font-google-sans-code",
});

const title = "Thavirak Svay, Backend Developer";
const description = profile.summary(experienceYears());

export const metadata: Metadata = {
  metadataBase: new URL("https://thavirak-svay.github.io"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Thavirak Svay",
    title,
    description,
  },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = { themeColor: "#fbfaf6" };

// Readies a page while its link is hovered, so the page transition starts on click instead of after a load.
const speculationRules = JSON.stringify({
  prerender: [
    {
      where: {
        and: [
          { or: [{ href_matches: "/" }, { href_matches: "/handbooks/*" }] },
          { not: { selector_matches: '[href^="#"]' } },
        ],
      },
      eagerness: "moderate",
    },
  ],
});

// Inline because a browser skips the transition when the opt-in arrives late in a stylesheet.
const pageTransitionOptIn =
  "@media (prefers-reduced-motion: no-preference){@view-transition{navigation:auto}}";

// Scrolled past the hero, its parts must not fly in from off screen, so .scrolled-away takes them out of the transition.
// While a page fades in, only what is on screen gets laid out.
// The rest follows one section per frame once the transition ends, so no single frame carries a whole handbook.
const arrival = `const root = document.documentElement.classList;
const markScroll = () => root.toggle("scrolled-away", scrollY > 120);
addEventListener("pageswap", () => {
  markScroll();
  try {
    sessionStorage.leftFromTop = root.contains("scrolled-away") ? "" : "yes";
  } catch {}
});
addEventListener("pagereveal", (event) => {
  const transition = event.viewTransition;
  if (!transition) return;
  const [nav] = performance.getEntriesByType("navigation");
  // a new page starts at the top; asking for scrollY would lay out all of it
  if (document.readyState !== "complete" && nav.type === "navigate" && !location.hash)
    root.add("arriving-lazy");
  else markScroll();
  let leftFromTop = false;
  try {
    leftFromTop = sessionStorage.leftFromTop === "yes";
  } catch {}
  const urls = [location.href, window.navigation?.activation?.from?.url];
  root.toggle(
    "between-handbooks",
    leftFromTop && urls.every((url) => url?.includes("/handbooks/"))
  );
  transition.finished.finally(() => {
    if (!root.contains("arriving-lazy")) return;
    const parts = [...document.querySelectorAll(".roadmap, .section")];
    const next = () => {
      const part = parts.find((item) => !item.style.contentVisibility);
      if (part) {
        part.style.contentVisibility = "visible";
        requestAnimationFrame(next);
        return;
      }
      root.remove("arriving-lazy");
      parts.forEach((item) => item.style.removeProperty("content-visibility"));
    };
    requestAnimationFrame(next);
  });
});`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${farro.variable} ${funnelSans.variable} ${googleSansCode.variable}`}
    >
      <head>
        <style dangerouslySetInnerHTML={{ __html: pageTransitionOptIn }} />
        <script dangerouslySetInnerHTML={{ __html: arrival }} />
      </head>
      <body>
        {children}
        <RandomHandbookLinks slugs={HANDBOOKS.map((book) => book.slug)} />
        <script
          type="speculationrules"
          dangerouslySetInnerHTML={{ __html: speculationRules }}
        />
      </body>
    </html>
  );
}
