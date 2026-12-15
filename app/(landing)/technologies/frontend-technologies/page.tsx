import type { Metadata } from "next";
import { LongformTemplate } from "@/components/pages/LongformTemplate";
import {
  frontendTechnologiesHead,
  frontendTechnologiesLongform,
} from "@/content/pages/longform-frontend-technologies";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * Frontend Technologies pillar, a category pillar under the Technology Stack
 * page (/technologies). This static segment takes precedence over
 * /technologies/[slug].
 */
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/technologies/frontend-technologies",
    "Frontend Technologies for Web Development | ClickMasters",
    "Explore React.js, Next.js, Angular and Vue.js for modern frontend development. Discover technologies for responsive websites and web applications.",
    "website",
    {
      title: "Frontend Technologies for Modern Web Applications",
      description:
        "How React.js, Next.js, Angular and Vue.js differ, and how to choose the right frontend technology for your website or web application.",
      image: {
        url: "/assets/technologies/frontend-technologies/frontend-technologies-og.jpg",
        width: 1200,
        height: 630,
        alt: "Laptop screen showing a web analytics dashboard with charts and performance metrics",
      },
    },
  );
}

export default function FrontendTechnologiesPage() {
  return (
    <LongformTemplate
      page={frontendTechnologiesHead}
      content={frontendTechnologiesLongform}
    />
  );
}
