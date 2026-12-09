import type { Metadata } from "next";
import { SectionHub } from "@/components/pages/SectionHub";
import { getChildren } from "@/content/guides";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/industries",
    "Industry Mobile App Development | ClickMasters",
    "Mobile apps built around each industry's systems and rules: healthcare, fintech, banking, e-commerce, education, logistics, real estate, travel and more.",
  );
}

export default function IndustriesPage() {
  return (
    <SectionHub
      section="industries"
      h1="Industry mobile app development"
      intro={[
        "The hard part of an industry app is rarely the screens. It is the system behind them: an EHR, a core banking platform, a commerce backend, a dispatch engine or an MLS feed, plus the rules that govern the data.",
        "These pages describe how we approach mobile apps in each industry, which integrations and regulations shape the scope, and what a sensible first release looks like.",
      ]}
      extraLinks={[
        ...getChildren("/industries").map((guide) => guide.path),
        "/solutions/on-demand-app-development",
      ]}
      extraLinksHeading="Industry guides"
      cta={{
        heading: "Building for a regulated or specialized industry?",
        body: "Tell us which systems the app must connect to and which rules apply. We will map the first release around them.",
      }}
    />
  );
}
