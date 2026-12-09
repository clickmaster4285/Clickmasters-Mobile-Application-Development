import type { Metadata } from "next";
import { LandingTemplate } from "@/components/pages/LandingTemplate";
import type { LandingPage } from "@/content/pages";
import {
  requirePage,
  sectionPageMetadata,
  sectionStaticParams,
} from "@/lib/page-metadata";

const SECTION = "hire-developers";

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
  return <LandingTemplate page={page} />;
}
