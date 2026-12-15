import type { Metadata } from "next";
import { LongformTemplate } from "@/components/pages/LongformTemplate";
import {
  programmingLanguagesHead,
  programmingLanguagesLongform,
} from "@/content/pages/longform-programming-languages";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * Programming Languages pillar, the first category pillar under the
 * Technology Stack page (/technologies). This static segment takes precedence
 * over /technologies/[slug], which serves the individual technology pages.
 */
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/technologies/programming-languages",
    "Programming Languages for Mobile App Development | ClickMasters",
    "Explore Swift, Kotlin, Java, Dart, JavaScript, TypeScript and Python for modern mobile and software application development.",
    "website",
    {
      title: "Programming Languages for Mobile App Development",
      description:
        "What Swift, Kotlin, Java, Dart, JavaScript, TypeScript and Python are used for in mobile and software development, and how to choose the right one.",
      image: {
        url: "/assets/technologies/programming-languages/programming-languages-og.jpg",
        width: 1200,
        height: 630,
        alt: "Close-up of a monitor showing colorful source code in a code editor",
      },
    },
  );
}

export default function ProgrammingLanguagesPage() {
  return (
    <LongformTemplate
      page={programmingLanguagesHead}
      content={programmingLanguagesLongform}
    />
  );
}
