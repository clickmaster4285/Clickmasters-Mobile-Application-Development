import type { Metadata } from "next";
import { LandingTemplate } from "@/components/pages/LandingTemplate";
import { LongformTemplate } from "@/components/pages/LongformTemplate";
import { getLongform } from "@/content/pages/longform-pages";
import type { LandingPage } from "@/content/pages";
import {
  requirePage,
  sectionPageMetadata,
  sectionStaticParams,
} from "@/lib/page-metadata";

const SECTION = "industries";

// Only published pages exist; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return sectionStaticParams(SECTION);
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return sectionPageMetadata(SECTION, (await params).slug);
}

export default async function Page({ params }: Props) {
  const page = requirePage(SECTION, (await params).slug) as LandingPage;
  // Industry pages rebuilt as long-form content use the block template.
  const longform = getLongform(`/${SECTION}/${page.slug}`);
  if (longform) return <LongformTemplate page={page} content={longform} />;
  return <LandingTemplate page={page} />;
}
