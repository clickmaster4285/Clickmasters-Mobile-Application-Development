import type { Metadata } from "next";
import { LongformTemplate } from "@/components/pages/LongformTemplate";
import {
  technologiesOverview,
  technologiesOverviewHead,
} from "@/content/pages/technologies-overview";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * Technology Stack pillar and hub for the Technologies section. Content lives
 * in content/pages/technologies-overview.ts; the technology lists come from
 * content/pages/tech-stack.ts, which the mega menu also uses.
 */
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/technologies",
    "Technology Stack for Mobile App Development | ClickMasters",
    "Explore the technology stack behind modern mobile apps: programming languages, frameworks, frontend, backend, cloud, databases and emerging technologies.",
    "website",
    {
      title: "Technology Stack for Modern Mobile App Development",
      description:
        "Programming languages, mobile frameworks, frontend, backend, cloud, databases and emerging technologies, and how ClickMasters chooses the right stack for each app.",
      image: {
        url: "/assets/technologies/technology-stack-og.jpg",
        width: 1200,
        height: 630,
        alt: "Close-up of colorful source code on a developer's monitor",
      },
    },
  );
}

export default function TechnologiesPage() {
  return (
    <LongformTemplate
      page={technologiesOverviewHead}
      content={technologiesOverview}
    />
  );
}
