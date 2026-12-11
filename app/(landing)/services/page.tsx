import type { Metadata } from "next";
import { LongformTemplate } from "@/components/pages/LongformTemplate";
import {
  servicesOverview,
  servicesOverviewHead,
} from "@/content/pages/services-overview";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * Services overview and hub for the whole Services section. Content lives
 * in content/pages/services-overview.ts; the detailed development pillar
 * stays at /services/mobile-app-development.
 */
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/services",
    "Mobile App Development Services | ClickMasters",
    "Explore mobile app development services for businesses, including iOS, Android, Flutter, React Native, UI/UX design, backend development and app support.",
    "website",
    {
      title: "Mobile App Development Services | ClickMasters",
      description:
        "Thirteen services in one team: iOS, Android and cross-platform development, UI/UX design, backend and APIs, testing, maintenance and modernization.",
      image: {
        url: "/assets/services/overview/services-overview-og.jpg",
        width: 1200,
        height: 630,
        alt: "Illustration of a smartphone connected to app screens, wireframes and backend services",
      },
    },
  );
}

export default function ServicesIndexPage() {
  return (
    <LongformTemplate page={servicesOverviewHead} content={servicesOverview} />
  );
}
