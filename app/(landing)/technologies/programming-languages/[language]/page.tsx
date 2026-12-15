import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LongformTemplate } from "@/components/pages/LongformTemplate";
import { languagePages } from "@/content/pages/longform-language-pages";
import { pageMetadata } from "@/lib/page-metadata";

/** The seven language pages under the Programming Languages pillar. */
export const dynamicParams = false;

export function generateStaticParams() {
  return languagePages.map((entry) => ({ language: entry.slug }));
}

type Props = { params: Promise<{ language: string }> };

function findEntry(slug: string) {
  const entry = languagePages.find((e) => e.slug === slug);
  if (!entry) notFound();
  return entry;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = findEntry((await params).language);
  return pageMetadata(
    entry.page.path,
    entry.title,
    entry.description,
    "article",
    {
      title: entry.head.h1,
      description: entry.ogDescription,
      image: {
        url: `/assets/technologies/programming-languages/programming-languages-${entry.slug}-og.jpg`,
        width: 1200,
        height: 630,
        alt: entry.heroAlt,
      },
    },
  );
}

export default async function LanguagePage({ params }: Props) {
  const entry = findEntry((await params).language);
  return <LongformTemplate page={entry.head} content={entry.page} />;
}
