import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionHub } from "@/components/pages/SectionHub";
import { hireSectionLive } from "@/content/pages";
import { pageMetadata } from "@/lib/page-metadata";

// Live only once an engagement model is confirmed (offeredHireModels in
// lib/site.ts); until then this URL is a 404 and is not linked anywhere.
export function generateMetadata(): Promise<Metadata> {
  if (!hireSectionLive) {
    return Promise.resolve({
      title: "Page Not Found",
      robots: { index: false },
    });
  }
  return pageMetadata(
    "/hire-developers",
    "Hire App Developers & Dedicated Teams | ClickMasters",
    "Hire iOS, Android, Flutter and React Native developers or a dedicated mobile team to extend your roadmap. Engagement terms set during a scoping call.",
  );
}

export default function HireDevelopersPage() {
  if (!hireSectionLive) notFound();
  return (
    <SectionHub
      section="hire-developers"
      h1="Hire app developers and dedicated teams"
      intro={[
        "Add experienced mobile engineers to your product without a long recruiting cycle. Developers work in your repositories, tools and rituals, with working-hour overlap agreed during onboarding.",
        "Choose the platform skills you need, or a dedicated team that covers design, mobile, backend and QA. Rates depend on seniority, engagement length and scope, and are quoted after a scoping call.",
      ]}
      cta={{
        heading: "Tell us who you need",
        body: "Share the platform, the seniority and the work ahead. We will propose developer profiles and an onboarding plan.",
      }}
    />
  );
}
