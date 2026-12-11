import type { Metadata } from "next";
import { LongformTemplate } from "@/components/pages/LongformTemplate";
import {
  solutionsOverview,
  solutionsOverviewHead,
} from "@/content/pages/solutions-overview";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * Solutions overview and hub for the whole Solutions section. Content lives
 * in content/pages/solutions-overview.ts; each solution's detail stays on
 * its own page under /solutions/[slug].
 */
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/solutions",
    "Mobile App Development Solutions for Businesses | ClickMasters",
    "Explore mobile app development solutions for startups and businesses: MVPs, on-demand apps, marketplaces, enterprise, e-commerce, SaaS and AI-powered apps.",
    "website",
    {
      title: "Mobile App Development Solutions for Businesses | ClickMasters",
      description:
        "Nine business-focused app solutions, from startup MVPs and marketplaces to enterprise, SaaS, e-commerce and AI-powered apps, planned around your users and workflows.",
      image: {
        url: "/assets/solutions/solutions-overview-og.jpg",
        width: 1200,
        height: 630,
        alt: "Business team around a conference table with laptops, planning a mobile app project",
      },
    },
  );
}

export default function SolutionsPage() {
  return (
    <LongformTemplate
      page={solutionsOverviewHead}
      content={solutionsOverview}
    />
  );
}
