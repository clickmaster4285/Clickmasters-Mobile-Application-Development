import type { Metadata } from "next";
import { SectionHub } from "@/components/pages/SectionHub";
import { pageMetadata } from "@/lib/page-metadata";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata(
    "/solutions",
    "Mobile App Solutions for Business | ClickMasters",
    "Mobile app solutions for startups and enterprises: MVPs, business and enterprise apps, SaaS, marketplaces, on-demand platforms and AI-powered apps.",
  );
}

export default function SolutionsPage() {
  return (
    <SectionHub
      section="solutions"
      h1="Mobile app solutions for startups and enterprises"
      intro={[
        "A solution starts from the business problem, not the framework: validating an idea with an MVP, giving field teams an app that works offline, launching a two-sided marketplace, or adding AI features users actually rely on.",
        "Each page below explains how we scope that kind of product, what the first release usually includes, and which technical decisions matter most. Looking for an app for a specific industry? See the industries we build for.",
      ]}
      extraLinks={[
        "/industries",
        "/industries/ecommerce-app-development",
        "/services/app-modernization",
        "/how-to-build-an-app/build-an-app-for-my-business",
      ]}
      extraLinksHeading="Also relevant"
      cta={{
        heading: "Talk through your product with an engineer",
        body: "Share the problem, the users and the deadline. We will suggest a first-release scope and the platform approach that fits it.",
      }}
    />
  );
}
