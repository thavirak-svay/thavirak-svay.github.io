import type { Metadata } from "next";
import { Farro, Fira_Mono, Funnel_Sans } from "next/font/google";
import "@/features/handbooks/styles/handbooks.css";

const farro = Farro({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--hb-font-display",
});

const funnelSans = Funnel_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--hb-font-body",
});

const firaMono = Fira_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--hb-font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Handbooks",
    template: "%s · Handbooks",
  },
  description:
    "Standalone technical handbooks and engineering references.",
};

export default function HandbooksLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`handbook-root ${farro.variable} ${funnelSans.variable} ${firaMono.variable}`}
    >
      {children}
    </div>
  );
}
