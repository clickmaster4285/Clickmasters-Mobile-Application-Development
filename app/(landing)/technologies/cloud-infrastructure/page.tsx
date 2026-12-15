import type { Metadata } from "next";
import { LongformTemplate } from "@/components/pages/LongformTemplate";
import {
  cloudInfrastructureHead,
  cloudInfrastructureLongform,
} from "@/content/pages/longform-cloud-infrastructure";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * Cloud & Infrastructure pillar, a category pillar under the Technology Stack
 * page (/technologies). This static segment takes precedence over
 * /technologies/[slug].
 */
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/technologies/cloud-infrastructure",
    "Cloud Infrastructure Technologies & Solutions | ClickMasters",
    "Explore AWS, Microsoft Azure, Google Cloud, Firebase, Docker and Kubernetes for modern cloud infrastructure, application deployment and scalable software systems.",
    "website",
    {
      title: "Cloud Infrastructure Technologies for Modern Applications",
      description:
        "How AWS, Microsoft Azure, Google Cloud, Firebase, Docker and Kubernetes differ, and how to plan cloud infrastructure for your application.",
      image: {
        url: "/assets/technologies/cloud-infrastructure/cloud-infrastructure-og.jpg",
        width: 1200,
        height: 630,
        alt: "Bright cumulus clouds against a pale sky",
      },
    },
  );
}

export default function CloudInfrastructurePage() {
  return (
    <LongformTemplate
      page={cloudInfrastructureHead}
      content={cloudInfrastructureLongform}
    />
  );
}
