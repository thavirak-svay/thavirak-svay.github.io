import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DEFAULT_HANDBOOK_SLUG,
  HandbookContent,
  HandbookShell,
  getHandbookBySlug,
} from "@/features/handbooks";

const defaultHandbook = getHandbookBySlug(DEFAULT_HANDBOOK_SLUG);

export const metadata: Metadata = {
  title: defaultHandbook?.title ?? "Handbooks",
  description: defaultHandbook?.description,
};

export default function HandbooksIndexPage() {
  const handbook = getHandbookBySlug(DEFAULT_HANDBOOK_SLUG);

  if (!handbook) {
    notFound();
  }

  return (
    <HandbookShell handbook={handbook}>
      <HandbookContent slug={handbook.slug} />
    </HandbookShell>
  );
}
