import type { Metadata } from "next";
import { ResourceTemplate } from "@/components/pages/ResourceTemplate";
import type { ResourcePage } from "@/content/pages";
import {
  requirePage,
  sectionPageMetadata,
  sectionStaticParams,
} from "@/lib/page-metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return sectionStaticParams("resources");
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return sectionPageMetadata("resources", (await params).slug);
}

export default async function Page({ params }: Props) {
  const page = requirePage("resources", (await params).slug) as ResourcePage;
  return <ResourceTemplate page={page} />;
}
