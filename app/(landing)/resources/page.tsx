import type { Metadata } from "next";
import { SectionHub } from "@/components/pages/SectionHub";
import { getHubs } from "@/content/guides";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/resources",
    "Mobile App Development Resources & Guides | ClickMasters",
    "Guides for planning a mobile app: development cost, process, iOS vs Android, Flutter vs React Native, 2027 trends and answers to common questions.",
  );
}

export default function ResourcesPage() {
  return (
    <SectionHub
      section="resources"
      h1="Mobile app development resources"
      intro={[
        "Practical reading for founders, product owners and IT leaders planning a mobile app: how the process runs, how to choose a platform, and what drives cost.",
        "These guides describe how projects are usually planned. They are not quotes and do not report client results.",
      ]}
      extraLinks={[
        "/cost-pricing",
        "/cost-pricing/cost-to-develop-an-app",
        ...getHubs()
          .map((hub) => hub.path)
          .filter((path) => path !== "/cost-pricing"),
        "/blog",
      ]}
      extraLinksHeading="Mobile app development guides"
      cta={{
        heading: "Have a question these guides don't answer?",
        body: "Send it with a few lines about your product. An engineer will reply.",
      }}
    />
  );
}
