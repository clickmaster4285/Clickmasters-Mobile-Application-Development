import type { Metadata } from "next";
import { LongformTemplate } from "@/components/pages/LongformTemplate";
import {
  databasesHead,
  databasesLongform,
} from "@/content/pages/longform-databases";
import { pageMetadata } from "@/lib/page-metadata";

/**
 * Databases pillar, a category pillar under the Technology Stack
 * page (/technologies). This static segment takes precedence over
 * /technologies/[slug].
 */
export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/technologies/databases",
    "Database Technologies for Mobile Apps | ClickMasters",
    "Compare PostgreSQL, MySQL, MongoDB, Firestore, Redis and SQL Server, and learn how to choose and integrate the right database for your mobile app.",
    "website",
    {
      title: "Database Technologies for Mobile App Development",
      description:
        "How SQL and NoSQL databases differ, where PostgreSQL, MySQL, MongoDB, Firestore, Redis and SQL Server fit, and how to choose one for your app.",
      image: {
        url: "/assets/technologies/databases/databases-og.jpg",
        width: 1200,
        height: 630,
        alt: "Long aisle of metal equipment racks in a server room",
      },
    },
  );
}

export default function DatabasesPage() {
  return <LongformTemplate page={databasesHead} content={databasesLongform} />;
}
