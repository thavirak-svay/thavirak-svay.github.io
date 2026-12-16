import type { ReactNode } from "react";

/* Two-tone icons on a 48 box: the stroke takes --tone, "fill" shapes take --tint. */
const ICONS = {
  you: (
    <>
      <rect x="9" y="9" width="30" height="21" rx="3" className="fill" />
      <path d="M4 37h40l-3-5H7zM18 25a6 6 0 0 1 12 0" />
      <circle cx="24" cy="17" r="3" />
    </>
  ),
  server: (
    <>
      <rect x="9" y="7" width="30" height="10" rx="2.5" className="fill" />
      <rect x="9" y="19" width="30" height="10" rx="2.5" className="fill" />
      <rect x="9" y="31" width="30" height="10" rx="2.5" className="fill" />
      <path d="M15 12h.1M20 12h.1M28 12h6M15 24h.1M20 24h.1M28 24h6M15 36h.1M20 36h.1M28 36h6" />
    </>
  ),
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
  app: (
    <>
      <rect x="5" y="9" width="38" height="30" rx="4" className="fill" />
      <path d="M5 17h38M10 13h.1M15 13h.1M13 24h10M13 31h16" />
    </>
  ),
  gateway: (
    <>
      <path
        d="M6 42V22a18 18 0 0 1 36 0v20h-9V23a9 9 0 0 0-18 0v19z"
        className="fill"
      />
      <path d="M20 33l3 3 6-7" />
    </>
  ),
  service: (
    <>
      <path d="M8 11v26c0 3.3 7 6 16 6s16-2.7 16-6V11" className="fill" />
      <ellipse cx="24" cy="11" rx="16" ry="6" className="fill" />
      <path d="M8 24c0 3.3 7 6 16 6s16-2.7 16-6" />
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
  keys: (
    <>
      <path d="M24 9v5M24 14L13 24M24 14l11 10M12 33v11h4M12 39h4M36 33v11h4M36 39h4" />
      <circle cx="24" cy="6" r="3" className="fill" />
      <circle cx="12" cy="28" r="5" className="fill" />
      <circle cx="36" cy="28" r="5" className="fill" />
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
  lock: (
    <>
      <rect x="5" y="20" width="38" height="23" rx="3" className="fill" />
      <path d="M17 20v-6a7 7 0 0 1 14 0v6M24 30v5" />
      <circle cx="24" cy="28" r="2" />
    </>
  ),
  passkey: (
    <>
      <circle cx="17" cy="13" r="7" className="fill" />
      <path d="M4 40c0-9 6-15 13-15 4 0 7 1.5 9 4M35 31v13l4-3M35 37h4" />
      <circle cx="35" cy="25" r="6" className="fill" />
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
