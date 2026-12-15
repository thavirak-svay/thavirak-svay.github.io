import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  HANDBOOKS,
  HandbookContent,
  HandbookShell,
  getHandbookBySlug,
} from "@/features/handbooks";

interface HandbookPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return HANDBOOKS.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: HandbookPageProps): Promise<Metadata> {
  const { slug } = await params;
  const handbook = getHandbookBySlug(slug);

  if (!handbook) {
    return { title: "Handbook Not Found" };
  }

  return {
    title: handbook.title,
    description: handbook.description,
  };
}

export default async function HandbookSlugPage({ params }: HandbookPageProps) {
  const { slug } = await params;
  const handbook = getHandbookBySlug(slug);

  if (!handbook) {
    notFound();
  }

  return (
    <HandbookShell handbook={handbook}>
      <HandbookContent slug={handbook.slug} />
    </HandbookShell>
  );
}
