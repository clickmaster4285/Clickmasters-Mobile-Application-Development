import type { Metadata } from "next";
import { LongformTemplate } from "@/components/pages/LongformTemplate";
import {
  mobileFrameworksHead,
  mobileFrameworksLongform,
} from "@/content/pages/longform-mobile-frameworks";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * Mobile Frameworks pillar, a category pillar under the Technology Stack page
 * (/technologies). This static segment takes precedence over
 * /technologies/[slug].
 */
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/technologies/mobile-frameworks",
    "Mobile App Development Frameworks | ClickMasters",
    "Explore Flutter, React Native, Ionic, .NET MAUI and native iOS and Android development approaches to choose the right technology for your mobile application.",
    "website",
    {
      title: "Mobile App Development Frameworks",
      description:
        "How Flutter, React Native, Ionic, .NET MAUI and native iOS and Android development compare, and how to choose the right approach for your app.",
      image: {
        url: "/assets/technologies/mobile-frameworks/mobile-frameworks-og.jpg",
        width: 1200,
        height: 630,
        alt: "Smartphone lying on a desk next to a tablet, stylus, mouse and keyboard",
      },
    },
  );
}

export default function MobileFrameworksPage() {
  return (
    <LongformTemplate
      page={mobileFrameworksHead}
      content={mobileFrameworksLongform}
    />
  );
}
