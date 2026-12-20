import type { ReactNode } from "react";

/* Two-tone icons on a 48 box: the stroke takes --tone, "fill" shapes take --tint. */
const ICONS = {
  provider: (
    <>
      <path
        d="M24 4l16 6v12c0 11-7 18-16 22C15 40 8 33 8 22V10z"
        className="fill"
      />
      <circle cx="24" cy="18" r="4.5" />
      <path d="M15.5 31a8.5 8.5 0 0 1 17 0" />
    </>
  ),
  fingerprint: (
    <>
      <circle cx="24" cy="24" r="19" className="fill" />
      <path d="M13 30c2-3 2-5 2-8a9 9 0 0 1 18 0c0 5 0 9-2 13M20 36c2-4 3-8 3-14M27 37c1-4 1-8 1-13a4 4 0 0 0-8-1" />
    </>
  ),
  key: (
    <>
      <circle cx="14" cy="24" r="9" className="fill" />
      <path d="M23 24h20v8M35 24v6" />
      <circle cx="14" cy="24" r="2.5" />
    </>
  ),
  cookie: (
    <>
      <path
        d="M25 5a19 19 0 1 0 18 18 7 7 0 0 1-8-7 8 8 0 0 1-10-11z"
        className="fill"
      />
      <path d="M17 18h.1M15 29h.1M25 26h.1M26 36h.1M34 30h.1" strokeWidth="4" />
    </>
  ),
  halves: (
    <>
      <circle cx="11" cy="16" r="6" className="fill" />
      <circle cx="37" cy="33" r="6" className="fill" />
      <path d="M17 16h12v5M24 16v4M31 33H19v5M24 33v4" />
    </>
  ),
  certificate: (
    <>
      <rect x="5" y="7" width="38" height="27" rx="3" className="fill" />
      <path d="M12 15h16M12 22h10" />
      <path d="M28 34v10l5-3 5 3V34" className="fill" />
      <circle cx="33" cy="29" r="6" className="fill" />
    </>
  ),
  token: (
    <>
      <path
        d="M4 12h40v8a4 4 0 0 0 0 8v8H4v-8a4 4 0 0 0 0-8z"
        className="fill"
      />
      <path d="M17 12v24" strokeDasharray="3 3" />
      <path d="M24 20h11M24 27h8" />
    </>
  ),
  badge: (
    <>
      <path d="M5 11h14l4 5h20v25H5z" className="fill" />
      <circle cx="24" cy="25" r="3.5" />
      <path d="M17 35a7 7 0 0 1 14 0" />
    </>
  ),
} satisfies Record<string, ReactNode>;

export type OverviewIconName = keyof typeof ICONS;

export function OverviewIcon({ name }: { name: OverviewIconName }) {
  return (
    <svg className="overview-icon" viewBox="0 0 48 48" aria-hidden="true">
      {ICONS[name]}
    </svg>
  );
}
