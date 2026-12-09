import type { Metadata } from "next";
import { SectionHub } from "@/components/pages/SectionHub";
import { getHubs } from "@/content/guides";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/services",
    "Mobile Application Development Services | ClickMasters",
    "Mobile application development services for US businesses: iOS, Android, Flutter, React Native, UI/UX design, backend, APIs, QA and app maintenance.",
  );
}

export default function ServicesIndexPage() {
  return (
    <SectionHub
      section="services"
      h1="Mobile application development services"
      intro={[
        "ClickMasters plans, designs, builds and supports mobile apps for startups and established businesses across the United States. We build natively in Swift and Kotlin when the product depends on platform features, and with Flutter or React Native when one codebase serves both stores well.",
        "Every engagement covers the full path from a scoped first release to the App Store and Google Play, with the backend, integrations, testing and maintenance a production app needs. Pick the service that matches where you are, or start with a free consultation and we will recommend a plan.",
      ]}
      extraLinks={getHubs().map((hub) => hub.path)}
      extraLinksHeading="Planning guides"
      cta={{
        heading: "Not sure which service fits?",
        body: "Tell us what the app must do, who uses it and which systems it has to talk to. We will reply with a recommended platform approach and a first-release scope.",
      }}
    />
  );
}
