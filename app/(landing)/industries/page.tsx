import type { Metadata } from "next";
import { LongformTemplate } from "@/components/pages/LongformTemplate";
import {
  industriesOverview,
  industriesOverviewHead,
} from "@/content/pages/industries-overview";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * Industries pillar and hub for the whole Industries section. Content lives
 * in content/pages/industries-overview.ts; each industry's detail stays on
 * its own page under /industries/[slug].
 */
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/industries",
    "Mobile App Development by Industry | ClickMasters",
    "Industry-specific mobile app development for healthcare, fintech, e-commerce, education, logistics, real estate and more, built around your workflows.",
    "website",
    {
      title: "Mobile App Development Solutions for Different Industries",
      description:
        "How ClickMasters plans and builds mobile apps around the users, systems and rules of 12 industries, from healthcare and banking to logistics and fitness.",
      image: {
        url: "/assets/industries/overview/industries-overview-og.jpg",
        width: 1200,
        height: 630,
        alt: "Business team discussing an industry-specific mobile app project around a tablet",
      },
    },
  );
}

export default function IndustriesPage() {
  return (
    <LongformTemplate
      page={industriesOverviewHead}
      content={industriesOverview}
    />
  );
}
