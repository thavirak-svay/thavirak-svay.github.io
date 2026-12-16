import type { Metadata } from "next";
import "@/features/handbooks/styles/handbooks.css";

export const metadata: Metadata = {
  title: {
    default: "Handbooks",
    template: "%s · Handbooks",
  },
  description: "Standalone technical handbooks and engineering references.",
};

export default function HandbooksLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="handbook-root">{children}</div>;
}
