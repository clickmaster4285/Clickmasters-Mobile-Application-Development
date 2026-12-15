import type { Metadata } from "next";
import { LongformTemplate } from "@/components/pages/LongformTemplate";
import {
  backendTechnologiesHead,
  backendTechnologiesLongform,
} from "@/content/pages/longform-backend-technologies";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * Backend Technologies pillar, a category pillar under the Technology Stack
 * page (/technologies). This static segment takes precedence over
 * /technologies/[slug].
 */
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/technologies/backend-technologies",
    "Backend Development Technologies | ClickMasters",
    "Explore Node.js, Laravel, Python, .NET, Django and Express.js for modern backend development, APIs, mobile applications and scalable software systems.",
    "website",
    {
      title: "Backend Technologies for Modern Applications",
      description:
        "What Node.js, Express.js, Laravel, Python, Django and .NET are, how they differ, and how to choose a backend for your mobile or web application.",
      image: {
        url: "/assets/technologies/backend-technologies/backend-technologies-og.jpg",
        width: 1200,
        height: 630,
        alt: "Server racks in a dark data center with colored network cables and status lights",
      },
    },
  );
}

export default function BackendTechnologiesPage() {
  return (
    <LongformTemplate
      page={backendTechnologiesHead}
      content={backendTechnologiesLongform}
    />
  );
}
