// Server component: sections render as static HTML. Only the navbar and
// the small islands in ./interactive ship JavaScript.
//
// Section order follows the US homepage SEO rewrite (December 2026). The
// projects section is a short introduction and client testimonials are not
// rendered: there is no verified client material yet (the old ones in Testimonials.tsx and
// content/case-study.ts were invented and are retired). Add them here once
// real, approved case studies and quotes exist.
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import {
  Capabilities,
  CompanyIntro,
  CoreServices,
  Engagement,
  IndustriesGrid,
  Projects,
  SolutionsGrid,
  TrustBar,
  WhyChoose,
} from "@/components/landing/HomeSections";
import { Process } from "@/components/landing/Process";
import { TechStack } from "@/components/landing/TechStack";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { Footer } from "@/components/landing/Footer";
import { FAQ } from "@/components/landing/FAQ";
import { FloatingContact } from "@/components/landing/FloatingContact";
import { ParallaxBackdrop } from "@/components/landing/scroll-effects";
import { ScrollReveal, SmoothScroll } from "@/components/landing/interactive";

export function HomePage() {
  return (
    <div className="relative min-h-screen bg-cream overflow-x-clip">
      <ParallaxBackdrop />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <CompanyIntro />
        <CoreServices />
        <Capabilities />
        <SolutionsGrid />
        <IndustriesGrid />
        <Process />
        <TechStack />
        <WhyChoose />
        <Projects />
        <Engagement />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingContact />
      <ScrollReveal />
      <SmoothScroll />
    </div>
  );
}
