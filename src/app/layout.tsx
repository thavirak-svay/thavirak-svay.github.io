import type { Metadata, Viewport } from "next";
import { Farro, Funnel_Sans, Google_Sans_Code } from "next/font/google";
import "./globals.css";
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${farro.variable} ${funnelSans.variable} ${googleSansCode.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
